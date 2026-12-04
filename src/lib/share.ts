export function whatsappShareUrl(siteUrl: string, extra = "") {
  const text =
    `॥ श्री गणेशाय नमः ॥\n\nYou are cordially invited to the wedding of *Shalu & Ashish* 💐\n` +
    `🗓️ 25–27 February 2027 · Delhi\n💍 Shubh Vivah: Saturday, 27 February 2027 · 6:30 PM onwards\n` +
    (extra ? `\n${extra}\n` : "") +
    `\nView the invitation: ${siteUrl}\n\n#AshishWedsShalu`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function currentUrl() {
  return typeof window === "undefined" ? "" : window.location.origin + window.location.pathname;
}
