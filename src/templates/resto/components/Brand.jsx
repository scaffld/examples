import { useState } from "react";
import { site } from "../data/site";

const words = site.name.trim().split(/\s+/);
const initials = (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();

// The client's logo from ?logo=, otherwise the initials set in a ruled circle like a stamp
export const LogoMark = ({ className = "" }) => {
  const [failed, setFailed] = useState(false);
  if (site.logo && !failed) {
    return <img src={site.logo} alt="" onError={() => setFailed(true)} className={`${className} rounded-full bg-rice object-contain`} />;
  }
  return (
    <span aria-hidden className={`${className} grid place-items-center rounded-full border-[1.5px] border-terra bg-rice font-serif font-semibold italic text-terra`}>
      <span className="grid h-[82%] w-[82%] place-items-center rounded-full border border-terra/40 text-[0.42em]">{initials}</span>
    </span>
  );
};

// Business name on two lines: first word upright, the rest in italic terracotta
export const NameLockup = () => (
  <>
    {words[0]}
    {words.length > 1 && (
      <>
        <br />
        <span className="font-normal italic tracking-[0.04em] text-terra">{words.slice(1).join(" ")}</span>
      </>
    )}
  </>
);
