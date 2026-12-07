import { io } from "socket.io-client";

const socket = io('http://localhost:3000');

function getParticipantId() {
    const key = "uu_participant_id";
    let id = sessionStorage.getItem(key);
    if (!id) {
        id = "p_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
        sessionStorage.setItem(key, id);
    }
    return id;
}

export { socket, getParticipantId };
export default socket;