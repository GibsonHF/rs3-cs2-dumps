//
function script21549(): void {
    if ((int0 > 10)) {
        if (((PLAYERMEMBER() == false) || (MAP_MEMBERS() == 0))) {
            stack(int1);
            return;
        };
    };
    var int3 = 1;
    var int4 = 0;
    var int5 = 0;
    var int6 = ((int2 - 4) - 16);
    var int7 = int1;
    var int8 = MIN(38, MAX(1, (((int2 - (2 * 4)) - 24) / 14)));
    var int9 = MAX(2, MIN(34, (int8 - 2)));
    if ((MODULO(int9, 2) == 1)) {
        int9 = (int9 - 1);
    };
    var int10 = MAX(1, (int9 - 4));
    var int11 = (int1 + ((34 - int9) / 2));
    while ((int3 <= 14)) {
        int4 = ((3200 + ((int0 - 1) * 14)) + int3);
        int5 = (4 + ((int3 - 1) * int8));
        CC_CREATE(comp(365, 18), 5, IF_GETNEXTSUBID(comp(365, 18)));  // settings:set_build
        CC_SETPOSITION(int5, int11, 0, 0);
        CC_SETSIZE(int9, int9, 0, 0);
        CC_SETGRAPHIC(18266 as graphic);
        CC_CREATE(comp(365, 20), 5, int4);  // settings:set_value
        CC_SETPOSITION((int5 + 2), (int11 + 2), 0, 0);
        CC_SETSIZE(int10, int10, 0, 0);
        if ((script6431() == 1)) {
            CC_SETDRAGDEADZONE(20);
            CC_SETDRAGDEADTIME(5);
        } else {
            CC_SETDRAGDEADZONE(15);
            CC_SETDRAGDEADTIME(15);
        };
        stack(21794);
        stack(-2147483645);
        stack(-2147483643);
        stack(-2147483642);
        stack(-2147483641);
        CC_SETONDRAGCOMPLETE("iiii");
        stack(int0);
        stack(int3);
        script21552();
        CC_SETOP(10, "Clear slot");
        int3 = (int3 + 1);
    };
    stack((3020 + int0));
    stack(0);
    stack(int6);
    stack(int1);
    stack("Clear preset");
    script21539();
    int7 = (int1 + 18);
    stack((3040 + int0));
    stack(1);
    stack(int6);
    stack(int7);
    stack("Share preset");
    script21539();
    stack(((int1 + 38) + 10));
    return;
}