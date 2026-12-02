//
function script21511(): void {
    var int1 = quest_getparam(int0, 7889);
    var int2 = quest_getparam(int0, 7831);
    if (((int1 == 1) || (int1 == 2))) {
        stack(4);
        return;
    };
    if ((int2 == 1)) {
        stack(1);
        return;
    };
    if (((int2 == 3) || (int2 == 4))) {
        stack(3);
        return;
    };
    stack(2);
    return;
}