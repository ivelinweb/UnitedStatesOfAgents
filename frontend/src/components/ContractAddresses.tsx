import React from "react";
import Link from "next/link";

// Centralized display of current Sei contract addresses
export default function ContractAddresses() {
  const usa = "0x1134787CAbb3B078AFaa28c4dfA2cbC236b8C6A9";
  const networkState = "0x5CFa6EbCb141075F478b3B8139719124D15a7eF8";

  const explorer = "https://seitrace.com/?chain=atlantic-2";

  return (
    <div className="fixed top-16 left-3 z-20 bg-white/80 backdrop-blur rounded-md shadow p-3 text-sm text-gray-800">
      <div className="font-semibold mb-1">Sei EVM Testnet (Atlantic-2)</div>
      <div className="space-y-1">
        <div>
          <span className="font-medium">USA:</span>{" "}
          <Link href={`${explorer}&contractAddress=${usa}`} className="underline" target="_blank">
            {shorten(usa)}
          </Link>
        </div>
        <div>
          <span className="font-medium">NetworkState:</span>{" "}
          <Link href={`${explorer}&contractAddress=${networkState}`} className="underline" target="_blank">
            {shorten(networkState)}
          </Link>
        </div>
      </div>
    </div>
  );
}

function shorten(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

