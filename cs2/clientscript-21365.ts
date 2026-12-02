//
function script21365(): void {
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    var int9 = -1;
    var int10 = -1;
    var int11 = -1;
    var int12 = -1;
    var int13 = 0;
    var int14 = 0;
    var int15 = 9342606;
    [int8, int9, int10, int11, int12] = dbrow_getfield(int0, 1605728, 0);
    if (((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int0, 1605664, 0)) == 1) || (script17431(int0, 0) >= 100))) {
        int14 = 1;
    };
    switch (int5) {
        case 0: {
            return;
        }
        case 1: {
            int6 = 20492;
            int7 = 21687;
            int8 = int11;
            int9 = int12;
            int10 = int12;
            break;
        }
        case 3: {
            int6 = 20492;
            int7 = 21687;
            int8 = int11;
            int9 = int11;
            int10 = int11;
            break;
        }
        case 2: {
            int6 = 20489;
            int7 = 20490;
            int15 = 15777401;
            int13 = 1;
            if ((int2 == int3)) {
                int6 = 20491;
                int8 = int10;
            };
            break;
        }
    };
    script7918(int2, 8, 0, 0, 1, 1, 0, 0, 1, 1, int6);
    stack(int2);
    stack(int4);
    stack(int13);
    stack(int6);
    stack(int7);
    stack(int8);
    stack(int9);
    script21366();
    script7918(int2, 18, 0, 0, 1, 1, 0, 0, 1, 1, int8);
    CC_SETASPECT(128, 128);
    CC_SETTILING(false);
    stack(int2);
    stack(int4);
    stack(int13);
    stack(int6);
    stack(int7);
    stack(int8);
    stack(int9);
    script21366();
    script20481(int2, 14, 0, 0, 1, 1, 0, 0, 1, 1, 2195, inttostring((int1 + 1), 10), int15, 1, 1);
    stack(int2);
    stack(int4);
    stack(int13);
    stack(int6);
    stack(int7);
    stack(int8);
    stack(int9);
    script21366();
    if ((int14 == 1)) {
        script7918(int2, 19, 0, 0, 1, 1, 0, 0, 1, 1, 16212);
        stack(int2);
        stack(int4);
        stack(int13);
        stack(int6);
        stack(int7);
        stack(int8);
        stack(int9);
        script21366();
    };
    return;
}