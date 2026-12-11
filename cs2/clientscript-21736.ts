//
function script21736(): void {
    var int0 = comp(1661, 2);  // christmas_advent_calendar:calendar_layer
    var int1 = 8;
    var int2 = 0;
    var int3 = 0;
    var string0 = "No minigame is currently active.";
    if ((IF_FIND(int0) == 0)) {
        return;
    };
    script21738();
    CC_DELETEALL(int0);
    if ((IF_HASSUB(int0) == 0)) {
        int2 = MAX(0, (IF_GETWIDTH(int0) - (int1 * 2)));
        int3 = MAX(0, (IF_GETHEIGHT(int0) - (int1 * 2)));
        script10629(int0, IF_GETNEXTSUBID(int0), int2, int3, int1, int1, string0, 16777215, 27, 1, 1, 0, 0);
    };
    script21737();
    return;
}