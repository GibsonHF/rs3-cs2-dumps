//
function script9097(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    var int4 = -1;
    var int5 = -1;
    switch (int0) {
        case 4: {
            CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 3240, 3241, 3242, 3243, 3244, 4767, 7));
            break;
        }
        case 7: {
            CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 185, 183, 2091, 8398, 190, 8398, 7));
            break;
        }
        case 8: {
            CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 4519, 4519, 3));
            break;
        }
        case 11:
        case 12: {
            CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 8742, 2));
            break;
        }
        case 13: {
            stack(int1);
            script21689();
            int5 = [];
            if ((int5 != -1)) {
                CC_SETONSTATTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, int5, 1));
            } else {
                stack(int1);
                script21690();
                if (BRANCH_GREATER_THAN(0)) {
                    CC_SETONSTATTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 0, 2, 1, 3, 5, 23, 4, 6, 28, 9));
                } else {
                    stack(int1);
                    script21691();
                    if (BRANCH_GREATER_THAN(0)) {
                        CC_SETONSTATTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 21, 23, 24, 25, 26, 27, 28, 29));
                    } else {
                        CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 8742, 2));
                    };
                };
            };
            break;
        }
        default: {
            CC_SETONVARTRANSMIT(callback(script9081, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 1));
            break;
        }
    };
    return;
}