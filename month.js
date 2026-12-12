/*
 * This program makes use of class elements, such as
 * aggregation, constructors, and methods, to create
 * a class for months and seasons of the year
*/
    const config = require("./config.json");

    let totalMonthInputAttempts = 0;
    let invalidMonthInputs = 0;
    
    class Month {
    constructor(monthNum, c = config) {
        
        let m = Number(monthNum);
        
        totalMonthInputAttempts++;
        this.config = c;
        
        if ((typeof monthNum !== "number" && typeof monthNum !== "string") 
            || !Number.isFinite(m)) {
            invalidMonthInputs++;
            console.warn("Month input rejected: Not a number");
            throw new TypeError("Month must be a number");
        }

        m = Math.round(m);
        
        if (m < 1 || m > 12) {
            invalidMonthInputs++;
            console.warn("Month input rejected: Not in range 1-12");
            throw new RangeError("Month must be between 1 & 12");
        }
        
        this.monthNumber = m;
    }

    setMonthNumber (monthNum) {
        let m = Number(monthNum);

        totalMonthInputAttempts++;

        if ((typeof monthNum !== "number" && typeof monthNum !== "string") 
            || !Number.isFinite(m)) {
            invalidMonthInputs++;
            console.warn("Month input rejected: Not a number");
            throw new TypeError("Month must be a number");
        }
        
        m = Math.round(m);
        
        if (m < 1 || m > 12) {
            invalidMonthInputs++;
            console.warn("Month input rejected: Not in range 1-12");
            throw new RangeError("Month must be between 1 & 12");
        } else {
            this.monthNumber = m;
        }
    }
    
    getMonthNumber() {
        return this.monthNumber;
    }
    
    getMonthName() {
        const monthList = ["January", "February", "March",
                        "April", "May", "June", "July",
                        "August", "September", "October",
                        "November", "December"];
        return monthList[this.monthNumber - 1];
        
    }
    
    getSeason() {
        if (!this.config.ENABLE_SEASON) {
            return "Seasons are currently disabled";
        }

        if (this.monthNumber == 12 || this.monthNumber <= 2)
           return "Winter";
        else if (this.monthNumber >= 3 && this.monthNumber <= 5)
            return "Spring";
        else if (this.monthNumber >= 6 && this.monthNumber <= 8)
            return "Summer";
        else if (this.monthNumber >= 9 && this.monthNumber <= 11)
            return "Fall";
    }
    
    toString() {
        return "Month Number: " + this.monthNumber + "\n" 
                + "Month Name: " + this.getMonthName() + "\n"
                + "Season: " + this.getSeason() + "\n";
    }
    
    equals(month2) {
        return this.monthNumber === month2.monthNumber
            ? "Yes" : "No";
    }
}

function reportMetrics() {
    const validationRate = totalMonthInputAttempts === 0
        ? 0
        : (invalidMonthInputs / totalMonthInputAttempts) * 100;

    console.log("-----MONTH CREATOR METRICS-----");
    console.log("Number of Month Input attempts:", totalMonthInputAttempts);
    console.log("Number of Invalid Month inputs:", invalidMonthInputs);
    console.log("Invalid Input Rate: ", validationRate.toFixed(2) + "%");
}
        
    let Jan = new Month(1, {ENABLE_SEASON: true});
    let Dec = new Month(12, {ENABLE_SEASON: false});
        
    console.log(Jan.toString());
    console.log(Dec.toString());
        
    console.log("Are these months the same? " 
                        + Jan.equals(Dec));

    reportMetrics();
    
module.exports = Month;

