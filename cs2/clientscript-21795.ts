//
function script21795(): void {
    var int2 = -1;
    var int3 = -1;
    var int4 = 0;
    switch (int0) {
        case 93716499:
        case 98631684:
        case 126025781: {
            int3 = 14539;
            break;
        }
        case 93716493:
        case 98566150:
        case 126025737:
        case 126025792: {
            int3 = 14723;
            break;
        }
        case 96010259: {
            if ((varplayer_463 == 0)) {
                int2 = 18819;
            } else {
                int2 = 18818;
            };
            break;
        }
        case 93716539:
        case 126025740:
        case 126025798: {
            if ((varplayer_462 == 1)) {
                int2 = 18854;
            } else {
                int2 = 20254;
            };
            break;
        }
        case 93716506:
        case 126025741:
        case 98697216:
        case 43384940:
        case 43384859:
        case 43384943:
        case 43384861:
        case 43384895:
        case 43384866:
        case 43384893:
        case 43384857:
        case 43384949:
        case 43384870:
        case 43384936:
        case 43384868:
        case 43384945:
        case 43384864: {
            int4 = enum_getvalue(9, 0, 5179, int0);
            int3 = enum_getvalue(0, 73, 5178, int4);
            break;
        }
    };
    if ((int3 == -1)) {
        stack(int0);
        script21306();
        int4 = [];
        if (((int4 != -1) && (int4 > 0))) {
            int3 = enum_getvalue(0, 73, 13200, int4);
        };
    };
    if ((int3 != -1)) {
        int2 = struct_getparam(int3, 2802);
    };
    if ((int2 == -1)) {
        if ((int1 != -1)) {
            if ((CC_FIND(int0, int1) == 1)) {
                int2 = CC_GETGRAPHIC();
            } else {
                int2 = IF_GETGRAPHIC(int0);
            };
        } else {
            int2 = IF_GETGRAPHIC(int0);
        };
    };
    stack(int2);
    return;
}