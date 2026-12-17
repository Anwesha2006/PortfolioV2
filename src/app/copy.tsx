"use client";
import { useState, useSyncExternalStore } from "react";
import { profile } from "../content";
const subscribe = () => () => {};
export default function Copy() {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Email copied");
    } catch {
      setMessage("Select and copy the address above.");
    }
  }
  return ready ? (
    <>
      <button onClick={copy}>Copy email</button>
      <span role="status">{message}</span>
    </>
  ) : null;
}
