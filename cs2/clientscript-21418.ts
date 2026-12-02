//
function script21418(): void {
    var int4 = dbrow_getfield(int0, 1605696, 0);
    var int5 = MAX(int2, (((int3 * 16) + 8) / 9));
    var int6 = ((int5 * 9) / 16);
    var int7 = ((int5 + 2) / 3);
    var int8 = ((int6 + 2) / 3);
    var int9 = 0;
    var int10 = -1 as graphic;
    stack(0);
    stack(int1);
    var int1 = (int1 + 1);
    script15937(0, 0, 1, 1, int5, int6, 0, 0);
    while ((int9 < 9)) {
        switch (int9) {
            case 0: {
                int10 = struct_getparam(int4, 6533);
                break;
            }
            case 1: {
                int10 = struct_getparam(int4, 6534);
                break;
            }
            case 2: {
                int10 = struct_getparam(int4, 6535);
                break;
            }
            case 3: {
                int10 = struct_getparam(int4, 6536);
                break;
            }
            case 4: {
                int10 = struct_getparam(int4, 6537);
                break;
            }
            case 5: {
                int10 = struct_getparam(int4, 6538);
                break;
            }
            case 6: {
                int10 = struct_getparam(int4, 6539);
                break;
            }
            case 7: {
                int10 = struct_getparam(int4, 6540);
                break;
            }
            case 8: {
                int10 = struct_getparam(int4, 6541);
                break;
            }
        };
        stack(0);
        stack(int1);
        int1 = (int1 + 1);
        script7918((MODULO(int9, 3) * int7), ((int9 / 3) * int8), 0, 0, int7, int8, 0, 0, int10);
        CC_GETDYNAMICLAYER();
        int9 = (int9 + 1);
    };
    stack(int1);
    return;
}