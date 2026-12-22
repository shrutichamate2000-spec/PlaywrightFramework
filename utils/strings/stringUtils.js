    /**
 * Extract a number from a currency/price string, e.g. "$29.99" -> 29.99.
 *  {string} priceString
 *  {number}
 */
export function parsePrice(pricestring){
        return parseFloat(String(pricestring).replace(/[^\d.-]/g, ""));
    }


    /**
 * Format a number as a currency string, e.g. 29.99 -> "$29.99".
 * {number} amount
 *  {string} [symbol='$']
 */
    function toCurrency(amount,symbol= "$"){
        return `${symbol} ${Number(amount.toFixed(2))}`;
    }


    /** Capitalize the first letter of a string. */
    function capitalize(text){
        if (!text) return "";
        return text.charAt(0).toUpperCase()+ text.splice(1);
    }
    
    
    /** Convert text to a URL/data-test friendly slug, e.g. "Sauce Labs Backpack" -> "sauce-labs-backpack". */
     
    export function slugify(text){
        return String(text).toLowerCase().trim().replace(/[()]/g, "").replace(/\s+/g, "-");
    }


    /** Remove all extra whitespace and trim. */
    function  normalizeSpaces(text){
        return String(text).replace(/\s+/g, " ").trim();
    }

    /*
2. .replace(/\s+/g, " ")
Replaces multiple whitespace characters with a single space.

Understanding the Regular Expression:
- / / – Defines a regular expression.
- \s – Matches whitespace characters (space, tab, newline).
- + – Matches one or more occurrences.
- g – Global flag; finds all matching occurrences.
- " " – Replaces matched whitespace with one space.
*/

/** Check if a string contains a substring (case-insensitive). */
export function containsIgnoreCase(haystack, needle) {
        return String(haystack).toLowerCase().includes(String(needle).toLowerCase());
}

export default { parsePrice, toCurrency, capitalize, slugify, normalizeSpaces, containsIgnoreCase };