//
function script11789(int0: number, int1: number): [number, number] {
    var int2 = -1;
    var int3 = 0;
    if ((int0 >= 1)) {
        if (((int0 <= 18) || (int0 == 1000000))) {
            [int3, int2] = script11792(int0, int1);
            return [int2, int3];
        };
    } else if ((int0 == 1000000)) {
        [int3, int2] = script11792(int0, int1);
        return [int2, int3];
    };
    switch (int0) {
        case 1003: {
            [int3, int2] = script11792(script11800(1003), int1);
            break;
        }
        case 1032: {
            [int3, int2] = script11792(varbitplayer_29138, int1);
            break;
        }
        case 1033: {
            [int3, int2] = script11792(varbitplayer_29139, int1);
            break;
        }
        case 1034: {
            [int3, int2] = script11792(varbitplayer_29140, int1);
            break;
        }
        case 1035: {
            [int3, int2] = script11792(varbitplayer_29141, int1);
            break;
        }
        case 1043: {
            [int3, int2] = script11792(varbitplayer_38830, int1);
            break;
        }
        case 1044: {
            [int3, int2] = script11792(varbitplayer_38831, int1);
            break;
        }
    };
    return [int2, int3];
}