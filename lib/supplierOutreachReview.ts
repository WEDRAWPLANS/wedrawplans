// Review-only screening of unsolicited offers. It never controls acceptance or delivery.
type SupplierOutreach = { reasons: string[] };

const SUPPLIER_PRODUCT =
  /\b(?:web design|website(?: design| redesign| development|s)?|ai (?:phone|voice|chat) assistants?|lead generation|marketing services|seo services?|business automation|staff perks?|greeting cards?|employee benefits?|outsourced bookkeeping)\b/i;

const SUPPLIER_OFFER =
  /\b(?:i|we)\s+(?:(?:can|could|would like to)\s+)?(?:build|develop|provide|offer|sell|give|help|supply|set up|specialise in|specialize in)\b|\bwe(?:['’]d| would) like to\b|\b(?:book|schedule) (?:a |your )?(?:demo|discovery call)\b|\byour business pays\b/i;

const DIRECT_PROJECT_REQUEST =
  /\b(?:i|we)\s+(?:(?:am|are)\s+(?:looking for|planning|considering)|(?:would like|need|want|require))\s+(?:some\s+|a\s+|an\s+|to\s+)?(?:quote|architectural drawings|planning drawings|building regulations drawings|planning permission|loft conversion|house extension|rear extension|side extension|garage conversion|extend|convert|renovate)\b/i;

const OPT_OUT_LANGUAGE =
  /\b(?:reply|respond)\b[^\n.]{0,75}\b(?:unsubscribe|opt out|stop)\b|\b(?:won['’]t|will not)\s+(?:contact you|hear from (?:me|us))\s+again\b|\b(?:click|use the link)\b[^\n.]{0,55}\b(?:unsubscribe|opt out)\b/i;

const OPT_OUT_PATH = /(?:^|[\/_-])(?:unsubscribe|opt[-_]?out)(?=$|[\/_-])/i;

// Look only at text already submitted. Never visit links or include them in the reasons.
function inspectLinks(message: string) {
  let hasExternalLink = false;
  let hasOptOutLink = false;
  for (const raw of message.match(/https?:\/\/[^\s<>"']+/gi) || []) {
    try {
      const url = new URL(raw.replace(/[.,;!)\]]+$/, ""));
      const host = url.hostname.toLowerCase();
      if (host === "wedrawplans.co.uk" || host.endsWith(".wedrawplans.co.uk")) continue;
      hasExternalLink = true;
      if (OPT_OUT_PATH.test(url.pathname)) hasOptOutLink = true;
    } catch {
      // Malformed text is not a signal.
    }
  }
  return { hasExternalLink, hasOptOutLink };
}

export function getSupplierOutreach(message: string, email: string): SupplierOutreach | null {
  if (!message || DIRECT_PROJECT_REQUEST.test(message)) return null;
  if (!SUPPLIER_PRODUCT.test(message) || !SUPPLIER_OFFER.test(message)) return null;

  const { hasExternalLink, hasOptOutLink } = inspectLinks(message);
  const optOut = hasOptOutLink || OPT_OUT_LANGUAGE.test(message);
  const noReply = /^(?:no[._-]?reply|do[._-]?not[._-]?reply)(?:[+._-][^@]*)?@/i.test(email.trim());
  // An ordinary external link, even alongside promotional-looking text, is not enough.
  if (!optOut && !(hasExternalLink && noReply)) return null;

  return {
    reasons: [
      "Commercial supplier offer",
      ...(optOut ? ["Opt-out wording or link"] : []),
      ...(hasExternalLink ? ["External link present"] : []),
      ...(noReply ? ["No-reply sender address"] : []),
    ],
  };
}
