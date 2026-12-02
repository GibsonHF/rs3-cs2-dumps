//
function script1935(int0: number): void {
    var int1 = 0;
    var int2 = -1;
    if (((int0 < 1) || (int0 > 14))) {
        stack(0);
        stack(0);
        stack(-1);
        return;
    };
    if ((int0 > 12)) {
        script1937(int0);
        [int1, int2] = [];
        stack((AND(int1, 16646144) / 131072));
        stack((AND(int1, 131056) / 16));
        stack(int2);
        return;
    };
    stack(int0);
    script1934();
    var int3 = [];
    if ((int3 == -1)) {
        stack(0);
        stack(0);
        stack(-1);
        return;
    };
    var int4 = 0;
    switch (struct_getparam(int3, 2806)) {
        case 1:
        case 2: {
            int4 = 1;
            break;
        }
        case 3: {
            int4 = 5;
            break;
        }
        case 4: {
            int4 = 6;
            break;
        }
        case 29: {
            int4 = 17;
            break;
        }
        case 5: {
            int4 = 3;
            break;
        }
        case 6: {
            int4 = 4;
            break;
        }
        default: {
            stack(0);
            stack(0);
            stack(-1);
            return;
        }
    };
    stack(int4);
    stack(struct_getparam(int3, 2793));
    stack(-1);
    return;
}