//
function script12343(int0: number, int1: number): [number, number, number, number, number] {
    if ((int0 == -1)) {
        stack(-1);
        stack(0);
        stack(0);
        stack(0);
        return [0, 0, 0, 0, 0];
    };
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = -1;
    var int11 = script13415(varbitplayer_18994);
    stack(varbitplayer_18994);
    script21759();
    var int12 = script8418(0);
    switch (int1) {
        case 0: {
            int10 = 94896131;
            int2 = struct_getparam(int0, 3457);
            int3 = struct_getparam(int0, 3458);
            int4 = struct_getparam(int0, 3459);
            int5 = struct_getparam(int0, 3460);
            int6 = struct_getparam(int0, 9559);
            int7 = struct_getparam(int0, 9560);
            int8 = struct_getparam(int0, 9561);
            int9 = struct_getparam(int0, 9562);
            break;
        }
        case 1: {
            int10 = 94896133;
            int2 = struct_getparam(int0, 3462);
            int3 = struct_getparam(int0, 3463);
            int4 = struct_getparam(int0, 3464);
            int5 = struct_getparam(int0, 3465);
            int6 = struct_getparam(int0, 9563);
            int7 = struct_getparam(int0, 9564);
            int8 = struct_getparam(int0, 9565);
            int9 = struct_getparam(int0, 9566);
            break;
        }
        case 2: {
            int10 = 94896135;
            int2 = struct_getparam(int0, 3467);
            int3 = struct_getparam(int0, 3468);
            int4 = struct_getparam(int0, 3469);
            int5 = struct_getparam(int0, 3470);
            int6 = struct_getparam(int0, 9567);
            int7 = struct_getparam(int0, 9568);
            int8 = struct_getparam(int0, 9569);
            int9 = struct_getparam(int0, 9570);
            break;
        }
        case 3: {
            int10 = 94896137;
            int2 = struct_getparam(int0, 3472);
            int3 = struct_getparam(int0, 3473);
            int4 = struct_getparam(int0, 3474);
            int5 = struct_getparam(int0, 3475);
            int6 = struct_getparam(int0, 9571);
            int7 = struct_getparam(int0, 9572);
            int8 = struct_getparam(int0, 9573);
            int9 = struct_getparam(int0, 9574);
            break;
        }
        case 4: {
            int10 = 94896139;
            int2 = struct_getparam(int0, 3477);
            int3 = struct_getparam(int0, 3478);
            int4 = struct_getparam(int0, 3479);
            int5 = struct_getparam(int0, 3480);
            int6 = struct_getparam(int0, 9575);
            int7 = struct_getparam(int0, 9576);
            int8 = struct_getparam(int0, 9577);
            int9 = struct_getparam(int0, 9578);
            break;
        }
    };
    if (((varbitplayer_38842 == 0) && (int5 == 394))) {
        int5 = 440;
    };
    stack(int11);
    script21762();
    if (((BRANCH_LESS_THAN(2) && (int5 == 450)) && (int12 != -1))) {
        stack(int5);
        stack(int12);
        script21761();
        int5 = ADD();
    };
    stack(int10);
    stack(int2);
    stack(int3);
    stack(int4);
    return [int5, int6, int7, int8, int9];
}