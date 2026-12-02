//
function script21475(): void {
    if ((STRING_LENGTH(string1) == 0)) {
        stack(int0);
        stack(int1);
        return;
    };
    var int5 = script10495(0);
    var int6 = MAX(18, script20478(string0, (int2 - int3), 2100, 0));
    var int7 = MAX(18, script20478(string1, (int2 - int3), 2100, 0));
    if (((STRING_LENGTH(string2) > 0) && (int4 != 2))) {
        int7 = MAX(int7, 24);
    };
    stack(0);
    stack(int0);
    var int0 = (int0 + 1);
    script15937(0, 0, 0, 0, int3, (int6 + int7), 1, 0);
    stack(0);
    stack(int0);
    int0 = (int0 + 1);
    script20481(0, 0, 0, 0, 0, 15, 1, 0, 2100, string0, script10495(0), 0, 0);
    stack(0);
    stack(int0);
    int0 = (int0 + 1);
    script20481(0, 18, 0, 0, 0, int7, 1, 0, 2100, string1, -1, 0, 0);
    if (((STRING_LENGTH(string2) > 0) && (int4 != 2))) {
        CC_SETHIDE(true);
        stack(0);
        stack(int0);
        int0 = (int0 + 1);
        script7858(0, 18, 0, 0, 0, 24, 1, 0, 4476, "Select to show");
        CC_SETOP(1, string2);
        stack(21476);
        stack(-2147483645);
        stack(-2147483643);
        CC_SETONOP("ii");
        CC_SETNOCLICKTHROUGH(true);
    };
    CC_GETDYNAMICLAYER();
    CC_GETDYNAMICLAYER();
    stack(int0);
    stack((((int1 + int7) + 18) + 4));
    return;
}