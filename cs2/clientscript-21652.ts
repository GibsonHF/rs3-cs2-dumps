//
function script21652(): void {
    var string0 = IF_GETTEXT(comp(1656, 55));  // account_summary:time_played_string
    var string1 = "<col=F0BE79>Playtime:</col> <col=FFFFFF>Tap to reveal</col>";
    var string2 = "<col=F0BE79>Playtime:</col> <col=FFFFFF>Click to reveal</col>";
    if (((strcmp(string0, string2) == 0) || (strcmp(string0, string1) == 0))) {
        IF_SETTEXT("<col=FFFFFF>Loading...</col>", comp(1656, 55));  // account_summary:time_played_string
    } else if ((script6431() == 1)) {
        IF_SETTEXT(string1, comp(1656, 55));  // account_summary:time_played_string
    } else {
        IF_SETTEXT(string2, comp(1656, 55));  // account_summary:time_played_string
    };
    return;
}