// TV <-> 핸드폰 연결. 처음엔 Supabase Realtime(방 코드별 임시 채널, 저장 없음)으로 만나고,
// 같은 와이파이면 WebRTC 직통으로 바꿔 지연을 줄인다.
const HOST = 'pjagaulfivafamhhiveg.supabase.co';
const KEY = 'sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI';
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };

export function channel(code, onMsg, onState) {
  const topic = 'realtime:dino-ride-' + code;
  let ws, ref = 0, joined = false, hb, retry = 500, closed = false;
  const raw = (event, payload, tp = topic) => {
    if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic: tp, event, payload, ref: String(++ref), join_ref: '1' }));
  };
  function open() {
    ws = new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
    const me = ws;
    ws.onopen = () => {
      raw('phx_join', { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [], private: false } });
      clearInterval(hb);
      hb = setInterval(() => raw('heartbeat', {}, 'phoenix'), 20000);
    };
    ws.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.topic !== topic) return;
      if (m.event === 'phx_reply' && !joined && m.payload && m.payload.status === 'ok') { joined = true; retry = 500; onState(true); }
      else if (m.event === 'broadcast' && m.payload && m.payload.payload) onMsg(m.payload.payload);
      else if (m.event === 'phx_error' || m.event === 'phx_close') me.close();
    };
    ws.onclose = () => {
      if (me !== ws) return;
      clearInterval(hb);
      if (joined) { joined = false; }
      onState(false);
      if (!closed) { setTimeout(open, retry); retry = Math.min(retry * 1.7, 6000); }
    };
  }
  open();
  return {
    send(p) { if (joined) raw('broadcast', { type: 'broadcast', event: 'm', payload: p }); },
    get ready() { return joined; },
    kick() { if (ws && ws.readyState > 1) { retry = 300; } },
    close() { closed = true; ws && ws.close(); },
  };
}

// 핸드폰 쪽
export function rtcCaller(id, send, onOpen, onMsg) {
  let pc, dc, queue = [];
  const stop = () => { try { pc && pc.close(); } catch {} pc = dc = null; queue = []; };
  return {
    async start() {
      stop();
      if (!window.RTCPeerConnection) return;
      const mine = pc = new RTCPeerConnection(ICE);
      dc = pc.createDataChannel('s', { ordered: false, maxRetransmits: 0 });
      dc.onopen = () => mine === pc && onOpen(true);
      dc.onclose = () => mine === pc && onOpen(false);
      dc.onmessage = e => { try { onMsg(JSON.parse(e.data)); } catch {} };
      pc.onicecandidate = e => e.candidate && mine === pc && send({ k: 'ice', id, to: 'tv', c: e.candidate.toJSON() });
      await pc.setLocalDescription(await pc.createOffer());
      send({ k: 'offer', id, sdp: mine.localDescription.sdp });
    },
    async signal(m) {
      if (!pc) return;
      try {
        if (m.k === 'answer' && pc.signalingState === 'have-local-offer') {
          await pc.setRemoteDescription({ type: 'answer', sdp: m.sdp });
          for (const c of queue) await pc.addIceCandidate(c); queue = [];
        } else if (m.k === 'ice') pc.remoteDescription ? await pc.addIceCandidate(m.c) : queue.push(m.c);
      } catch (e) { console.warn('rtc', e); }
    },
    send(p) { if (dc && dc.readyState === 'open') { dc.send(JSON.stringify(p)); return true; } return false; },
    get open() { return !!dc && dc.readyState === 'open'; },
    stop,
  };
}

// TV 쪽: 핸드폰 하나당 하나
export function rtcAnswerer(id, send, onMsg) {
  let pc, dc, queue = [];
  return {
    async signal(m) {
      if (!window.RTCPeerConnection) return;
      try {
        if (m.k === 'offer') {
          try { pc && pc.close(); } catch {}
          queue = []; dc = null;
          const mine = pc = new RTCPeerConnection(ICE);
          pc.ondatachannel = e => { dc = e.channel; dc.onmessage = x => { try { onMsg(JSON.parse(x.data)); } catch {} }; };
          pc.onicecandidate = e => e.candidate && mine === pc && send({ k: 'ice', to: id, c: e.candidate.toJSON() });
          await pc.setRemoteDescription({ type: 'offer', sdp: m.sdp });
          await pc.setLocalDescription(await pc.createAnswer());
          send({ k: 'answer', to: id, sdp: mine.localDescription.sdp });
          for (const c of queue) await pc.addIceCandidate(c); queue = [];
        } else if (m.k === 'ice') pc && pc.remoteDescription ? await pc.addIceCandidate(m.c) : queue.push(m.c);
      } catch (e) { console.warn('rtc', e); }
    },
    send(p) { if (dc && dc.readyState === 'open') { dc.send(JSON.stringify(p)); return true; } return false; },
    get open() { return !!dc && dc.readyState === 'open'; },
    close() { try { pc && pc.close(); } catch {} pc = dc = null; },
  };
}
