//
function script21304(): void {
    var int1 = -1 as obj;
    var int2 = -1 as obj;
    var int3 = -1 as obj;
    var int4 = -1 as obj;
    var int5 = -1 as obj;
    var int6 = -1 as obj;
    var int7 = 0;
    if ((int0 == -1)) {
        stack(-1);
        stack(-1);
        stack(-1);
        stack(-1);
        stack(-1);
        return;
    };
    switch (int0) {
        case 2719: {
            stack(313);
            stack(314);
            stack(11334);
            stack(11324);
            stack(11326);
            return;
        }
        case 2716: {
            stack(3150);
            stack(-1);
            stack(-1);
            stack(-1);
            stack(-1);
            return;
        }
    };
    int7 = (int7 + 1);
    while ((int7 <= 8)) {
        switch (int7) {
            case 1: {
                int6 = struct_getparam(int0, 2004);
                break;
            }
            case 2: {
                int6 = struct_getparam(int0, 2011);
                break;
            }
            case 3: {
                int6 = struct_getparam(int0, 2018);
                break;
            }
            case 4: {
                int6 = struct_getparam(int0, 2025);
                break;
            }
            case 5: {
                int6 = struct_getparam(int0, 2032);
                break;
            }
            case 6: {
                int6 = struct_getparam(int0, 2039);
                break;
            }
            case 7: {
                int6 = struct_getparam(int0, 2046);
                break;
            }
            case 8: {
                int6 = struct_getparam(int0, 2053);
                break;
            }
        };
        if (((((((int6 != -1 as obj) && (int6 != int1)) && (int6 != int2)) && (int6 != int3)) && (int6 != int4)) && (int6 != int5))) {
            if ((int1 == -1 as obj)) {
                int1 = int6;
            } else if ((int2 == -1 as obj)) {
                int2 = int6;
            } else if ((int3 == -1 as obj)) {
                int3 = int6;
            } else if ((int4 == -1 as obj)) {
                int4 = int6;
            } else if ((int5 == -1 as obj)) {
                int5 = int6;
            };
        };
    };
    stack(int1);
    stack(int2);
    stack(int3);
    stack(int4);
    stack(int5);
    return;
}