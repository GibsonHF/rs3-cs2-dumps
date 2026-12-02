//
function script20706(int0: number, int1: number, int2: number, int3: number, string0: string): void {
    var int11 = 1;
    var int12 = script10076();
    if (((((((((((((IF_FIND[1](int12) == 1) && (cc_getparam[1](4145) == 9)) && (CC_FIND(int12, 0) == 1)) && (strcmp(cc_getparam(4262), string0) == 0)) && (cc_getparam(4261) == int0)) && (cc_getparam(6169) == int1)) && (cc_getparam(7766) == int2)) && (cc_getparam(7767) == int3)) && (cc_getparam(7768) == int4)) && (cc_getparam(7769) == int5)) && (cc_getparam(7770) == int6)) && (cc_getparam(7771) == int7))) {
        if ((cc_getparam(7773) == 1)) {
            if ((int8 == 1)) {
                int11 = 0;
            } else if (((cc_getparam(7773) == 0) && (int8 == 0))) {
                int11 = 0;
            };
        } else if (((cc_getparam(7773) == 0) && (int8 == 0))) {
            int11 = 0;
        };
    };
    if ((int11 == 1)) {
        CC_DELETEALL(int12);
        CC_CREATE(int12, 5, 0);
        cc_setparam(7773, int8);
        cc_setparam(4261, int0);
        cc_setparam(6169, int1);
        cc_setparam(7766, int2);
        cc_setparam(7767, int3);
        cc_setparam(7768, int4);
        cc_setparam(7769, int5);
        cc_setparam(7770, int6);
        cc_setparam(7771, int7);
        CC_SETPARAM_STRING(4262, string0);
    };
    script9566("", -1, 9, 1000, 25, int9, int10, -1, 16777215, int11, 0);
    return;
}