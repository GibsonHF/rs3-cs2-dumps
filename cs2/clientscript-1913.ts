//
function script1913(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number): void {
    var int2 = INV_GETOBJ(94 as inv, 3);
    var int3 = INV_GETOBJ(94 as inv, 5);
    var int4 = 0;
    switch (int0) {
        case 1: {
            int4 = ((INV_TOTALPARAM(94 as inv, 3267) - item_getparam(int2, 3267)) - item_getparam(int3, 3267));
            break;
        }
        case 2: {
            int4 = ((INV_TOTALPARAM(94 as inv, 4) - item_getparam(int2, 4)) - item_getparam(int3, 4));
            break;
        }
        case 3: {
            int4 = ((INV_TOTALPARAM(94 as inv, 3) - item_getparam(int2, 3)) - item_getparam(int3, 3));
            break;
        }
        case 17: {
            int4 = ((INV_TOTALPARAM(94 as inv, 8879) - item_getparam(int2, 8879)) - item_getparam(int3, 8879));
            break;
        }
    };
    stack(int4);
    stack(int2);
    stack(int0);
    script1863();
    stack(ADD());
    stack(int3);
    stack(int0);
    script1863();
    stack(ADD());
    stack(int1);
    stack(int0);
    script1863();
    stack(SUB());
    return;
}