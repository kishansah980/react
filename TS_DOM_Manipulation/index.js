"use strict";
//Enum
var WeekDays;
(function (WeekDays) {
    WeekDays[WeekDays["Sunday"] = 5] = "Sunday";
    WeekDays[WeekDays["Monday"] = 6] = "Monday";
    WeekDays[WeekDays["Tuesday"] = 7] = "Tuesday";
})(WeekDays || (WeekDays = {}));
console.log(WeekDays.Monday);
