import SignalMotion from "./signal-motion";
import Image from "next/image";
export default function Signal() {
  return (
    <figure>
      <div className="signal-field">
        <Image
          src="/signal.svg"
          alt=""
          aria-hidden="true"
          width={500}
          height={390}
          unoptimized
          preload
          style={{ width: "100%", height: "auto", display: "block" }}
        />
        <SignalMotion />
      </div>
      <figcaption>Signal study · illustration</figcaption>
    </figure>
  );
}
