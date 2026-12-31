// Inclusive start; exclusive end at exactly 23:59 IST on 1 January 2027.
// Explicit UTC offset keeps the same cutoff in every visitor's time zone.
export const NEW_YEAR_WISH_START=Date.parse('2027-01-01T00:00:00+05:30');
export const NEW_YEAR_WISH_END=Date.parse('2027-01-01T23:59:00+05:30');
export function isNewYearGreetingActive(now=Date.now()){
 return now>=NEW_YEAR_WISH_START&&now<NEW_YEAR_WISH_END;
}
