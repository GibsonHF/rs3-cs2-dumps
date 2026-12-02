//
function script8304(int0: number, int1: number): void {
    if (((script8874() == 0) && (int0 != 1008))) {
        script8306();
        return;
    };
    var int2 = script10405(int0);
    var int3 = struct_getparam(int2, 3494);
    var int4 = struct_getparam(int2, 3503);
    var int5 = struct_getparam(int2, 3509);
    stack(varbitplayer_18994);
    script21759();
    var int6 = [];
    if (((int1 == 0) && (int6 != -1))) {
        IF_SETHIDE(int1, struct_getparam(int6, 3503));
    };
    var int7 = IF_GETX(int4);
    var int8 = IF_GETY(int4);
    var int9 = IF_GETWIDTH(int4);
    var int10 = IF_GETHEIGHT(int4);
    var int11 = script10405(varclient_3466);
    var int12 = script8418(int11, 0);
    var int13 = struct_getparam(int11, 3494);
    var int14 = -1;
    var int15 = -1;
    var int16 = -1;
    var int17 = 0;
    var int18 = script8309(int0);
    if ((varclient_4105 != -1)) {
        if ((int18 != 1)) {
            script2015(int0);
        } else if (((int18 == 1) && (varclient_4105 != varclient_3466))) {
            script2015(int0);
        };
    };
    var int19 = 1;
    switch (int18) {
        case 3: {
            script8323(int0, 1);
            break;
        }
        case 1: {
            int14 = struct_getparam(int11, 3503);
            int15 = struct_getparam(int11, 3509);
            int17 = ((varclient_4107 + IF_GETSCROLLX(int5)) - IF_GETSCROLLX(int15));
            if ((varclient_4105 != -1)) {
                script2015(int0);
            };
            int16 = script1849(int12, int14, int15, struct_getparam(int12, 3578), int17);
            script8356(varclient_3466, int0, int16, 1, 1);
            IF_SENDTOFRONT(int4);
            script8157(int0);
            break;
        }
        case 2: {
            [int7, int8, int9, int10] = script8717(varclient_3466);
            IF_SETHIDE(false, struct_getparam(int2, 3503));
            IF_SETHIDE(false, struct_getparam(int11, 3503));
            script8387(script8717(int0), varclient_3466);
            script8387(int7, int8, int9, int10, int0);
            script8705(varclient_3466);
            script6739(7);
            break;
        }
        case -1: {
            script8307(int0, 1);
            script8157(int0);
            break;
        }
        default: {
            [int7, int8, int9, int10, int19] = script8382(int7, int8, int9, int10, int0, 1, 1);
            if ((int19 == 0)) {
                script8307(int0, 1);
            } else {
                script8387(int7, int8, int9, int10, int0);
                script8388(int0);
            };
            break;
        }
    };
    if ((((int19 == 1) && (int18 != 3)) && (int18 != -1))) {
        stack(int0);
        script21743();
    };
    script8305(int0);
    if ((int19 == 1)) {
        script8731();
    };
    if (((struct_getparam(int2, 6643) == 1) && (script6354(struct_getparam(int2, 3514)) == 1))) {
        script8268(int0, 1);
    };
    script9690(int0);
    return;
}