//
function script21318(): void {
    var int11 = dbrow_getfield(int2, 1609728, 0);
    var int12 = (int11 * 6);
    var int13 = 0;
    var int14 = 0;
    switch (varbitclient_14904) {
        case 1: {
            if ((int9 == 0)) {
                stack(0);
                return;
            };
            break;
        }
        case 3: {
            if ((int10 > 0)) {
                stack(0);
                return;
            };
            break;
        }
        case 2: {
            if (((int10 <= 0) || (int9 == 1))) {
                stack(0);
                return;
            };
            break;
        }
    };
    if ((((int7 == 1) && (CC_FIND(int0, (int11 * 6)) == 1)) && (CC_FIND[1](int1, int11) == 1))) {
        CC_SETPOSITION(int3, int4, 0, 0);
        CC_SETSIZE(int5, int6, 0, 0);
        CC_SETPOSITION[1](int3, int4, 0, 0);
        CC_SETSIZE[1](int5, int6, 0, 0);
        stack(1);
        return;
    };
    var string0 = dbrow_getfield(int2, 1609744, 0);
    var string1 = "--";
    var int15 = 15777401;
    var int16 = 15777401;
    if ((int10 >= 0)) {
        string1 = `${inttostring(int10, 10)}%`;
        if ((int10 != 0)) {
            int16 = 16448000;
        };
    };
    if ((int9 == 1)) {
        int15 = 3340850;
        int16 = 3340850;
        string1 = "Complete";
    };
    if ((int8 == 0)) {
        int15 = 7829367;
        int16 = 7829367;
        string1 = "Locked";
    };
    script15938(int1, 0, int11, int3, int4, 0, 0, int5, int6, 0, 0);
    CC_SETOPBASE(string0);
    if ((int8 == 1)) {
        CC_SETOP(1, "Open path");
    } else {
        CC_SETOP(1, "View lock reason");
    };
    stack(21320);
    stack(-2147483645);
    stack(-2147483643);
    stack(int11);
    stack(int2);
    CC_SETONOP("iiii");
    script15938(int0, 0, int12, int3, int4, 0, 0, int5, int6, 0, 0);
    script17601(0, (int12 + 1), 0, 0, 0, 0, 0, 0, 1, 1, 21324, "");
    stack(4);
    stack(32);
    stack(4);
    stack(4);
    unk12172();
    CC_SETNOCLICKTHROUGH(false);
    script7918(0, (int12 + 3), 0, 0, 0, 0, 0, 0, 1, 1, -1);
    stack(int2);
    script21326();
    if ((int8 == 0)) {
        CC_SETCOLOUR(7829367);
        CC_SETTRANS(128);
    } else if ((int9 == 1)) {
        CC_SETTRANS(64);
    };
    CC_SETNOCLICKTHROUGH(false);
    CC_GETDYNAMICLAYER();
    CC_GETDYNAMICLAYER();
    script20481(0, (int12 + 2), 6, 3, 0, 0, 12, 24, 1, 0, 21334, string0, int15, 1, 1);
    CC_SETMAXLINES(2);
    CC_SETNOCLICKTHROUGH(false);
    CC_SETTEXTALIGN(1, 1, 12);
    script20481(0, (int12 + 4), 0, 10, 1, 2, 80, 14, 0, 0, 21334, string1, int16, 1, 1);
    CC_SETNOCLICKTHROUGH(false);
    if ((int8 == 0)) {
        script7918(0, (int12 + 5), 0, 0, 1, 1, 48, 48, 0, 0, 15945);
        CC_SETNOCLICKTHROUGH(false);
    } else if ((int9 == 1)) {
        script7918(0, (int12 + 5), 0, 0, 1, 1, 96, 96, 0, 0, 17057);
        CC_SETNOCLICKTHROUGH(false);
    };
    stack(1);
    return;
}