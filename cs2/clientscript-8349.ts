//
function script8349(int0: number, int1: number, int2: number): void {
    var int3 = 0;
    var int4 = script10405(int0);
    stack(int4);
    stack(int0);
    script21769();
    var int5 = [];
    stack(int4);
    stack(int0);
    script21770();
    var int6 = [];
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    switch (int2) {
        case 0: {
            int7 = IF_GETSCROLLWIDTH(int6);
            int3 = (int7 / 10);
            int9 = (0 - int3);
            break;
        }
        case 2: {
            int7 = IF_GETSCROLLWIDTH(int6);
            int3 = (int7 / 10);
            int9 = int3;
            break;
        }
        case 1: {
            int7 = IF_GETSCROLLHEIGHT(int6);
            int3 = (int7 / 10);
            int8 = int3;
            break;
        }
        case 3: {
            int7 = IF_GETSCROLLHEIGHT(int6);
            int3 = (int7 / 10);
            int8 = (0 - int3);
            break;
        }
    };
    if ((CC_FIND(int5, int1) == 1)) {
        CC_SETPOSITION((CC_GETX() + int8), (CC_GETY() + int9), 0, 0);
    };
    script8332(int0);
    return;
}