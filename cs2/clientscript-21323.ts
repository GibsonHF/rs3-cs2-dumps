//
function script21323(): void {
    switch (int1) {
        case 0: {
            CC_SETGRAPHIC(-1 as graphic);
            return;
        }
        case 3: {
            CC_SETGRAPHIC(15945 as graphic);
            CC_SETTRANS(0);
            return;
        }
        case 1: {
            CC_SETTRANS(191);
            break;
        }
        case 2: {
            if ((int2 == 1)) {
                CC_SETTRANS(128);
            } else {
                CC_SETTRANS(0);
            };
            break;
        }
    };
    var int4 = -1;
    var int5 = -1;
    script10676(int0);
    [int4, int5] = [];
    if ((int5 != -1)) {
        if ((int3 != -1)) {
            var int3 = SCALE(int3, 16384, 6554);
            CC_SETSIZE(int3, SCALE(int3, 36, 32), 0, 0);
            CC_SETPOSITION(2, 0, 1, 1);
        };
        CC_SETOBJECT_HIGHRES(int5);
        return;
    };
    CC_SETGRAPHIC(int4);
    return;
}