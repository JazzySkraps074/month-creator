const Month = require("./month");
console.log(Month);

describe ("Gets month or season based on month number", () => {

    test("Setter converts and rounds a numeric string", () => {
        const month = new Month(1);
        month.setMonthNumber("2.5");
        expect (month.getMonthNumber()).toBe(3);
        expect (month.getMonthName()).toBe("March");
    })

    test("Setter throws for a month number above 12", () => {
        const month = new Month(1);
        expect (() => month.setMonthNumber(13)).toThrow(RangeError);
    });

    /* EP Test #1: Uses 0, which is just outside the
       valid range of 1-12 */
    test("Month number 0 throws a " +
         "RangeError", () => {
        expect (() => new Month(0)).toThrow(RangeError);
    })

    // BVA Test #1: Uses 1 in the valid range 1-12
    test("Month number 1 returns January", () => {
        const month = new Month(1);
        expect (month.getMonthName()).toBe("January");
    })

    // BVA Test #2: Uses 12 in the valid range 1-12
    test("Month number 12 returns December", () => {
        const month = new Month(12);
        expect (month.getMonthName()).toBe("December");
    })

    /* EP Test #2: Uses 13, which is just outside the
       valid range of 1-12 */
    test("Month number 13 throws a " +
         "RangeError", () => {
        expect (() => new Month(13)).toThrow(RangeError);
    })

    test("String abc throws a " +
         "TypeError", () => {
        expect (() => new Month("abc")).toThrow(TypeError);
    })

    test("2.4 rounds to month number 2 " +
         "and returns February", () => {
        const month = new Month(2.4);
        expect (month.getMonthName()).toBe("February");
    })

    test("String 2.5 is converted to an integer, " +
         "rounds to month number 3 and returns March", () => {
        const month = new Month("2.5");
        expect (month.getMonthName()).toBe("March");
    })

    test("12.5 rounds to month number 13 " +
         "and throws a RangeError", () => {
        expect (() => new Month(12.5)).toThrow(RangeError);
    })

    test("Month number 1 returns " +
         "Winter when seasons are enabled", () => {
        const config = {ENABLE_SEASON: true};
        const month = new Month(1, config);
        expect (month.getSeason()).toBe("Winter");
    })

    test("Month number 4 returns " +
         "Spring when seasons are enabled", () => {
        const config = {ENABLE_SEASON: true};
        const month = new Month(4, config);
        expect (month.getSeason()).toBe("Spring");
    })

    test("Month number 7 returns " +
         "Summer when seasons are enabled", () => {
        const config = {ENABLE_SEASON: true};
        const month = new Month(7, config);
        expect (month.getSeason()).toBe("Summer");
    })

    test("Month number 10 returns " +
         "Fall when seasons are enabled", () => {
        const config = {ENABLE_SEASON: true};
        const month = new Month(10, config);
        expect (month.getSeason()).toBe("Fall");
    })

    test("Month number 12 returns " +
         "disabled message when seasons are disabled", () => {
        const config = {ENABLE_SEASON: false};
        const month = new Month(12, config);
        expect (month.getSeason()).toBe("Seasons are currently disabled");
    })

    test("Months returned by numbers 1 " +
         "and 12 are equal, and returns No", () => {
        const month1 = new Month(1);
        const month2 = new Month(12)
        expect (month1.equals(month2)).toBe("No");
    })

    /* A test double is not needed here because there is no external
    dependency that this code relies on */

})
