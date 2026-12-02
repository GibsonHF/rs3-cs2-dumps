//
function script12418(int0: number): void {
    var int1 = 0;
    var int2 = 0;
    if ((int0 == 1)) {
        [int1, int2] = script8825(5, 96);
        if ((int1 == 0)) {
            IF_SETOPKEY(1, 0, 0, comp(1678, 24));
        } else {
            script8844(1, int1, int2, 109969432, -1);
        };
        [int1, int2] = script8825(5, 102);
        if ((int1 == 0)) {
            IF_SETOPKEY(1, 0, 0, comp(1678, 24));
        } else {
            script8844(1, int1, int2, 109969430, -1);
        };
    } else {
        IF_SETOPKEY(1, 0, 0, comp(1678, 24));
        IF_SETOPKEY(1, 0, 0, comp(1678, 22));
        IF_SETOPKEY(1, 0, 0, comp(1678, 15));
    };
    return;
}