/** Of het contactformulier berichten kan versturen. Zo niet, dan sturen we bezoekers er niet heen vanuit de subsidiecheck. */
export const canSendMail = () => process.env.NODE_ENV !== "production" || !!(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
