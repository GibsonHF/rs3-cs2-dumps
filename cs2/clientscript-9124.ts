//
function script9124(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    var int4 = -1;
    var int5 = -1;
    switch (int0) {
        case 2: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, int2, int3, 8742, 1));
            break;
        }
        case 5: {
            int4 = enum_getvalue(0, 17, 681, int1);
            CC_SETONSTATTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, int4, 1));
            break;
        }
        case 3: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 8731, 7124, 2));
            break;
        }
        case 4: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 3240, 3241, 3242, 3243, 3244, 4767, 6));
            break;
        }
        case 7: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 185, 183, 2091, 8398, 190, 8398, 6));
            break;
        }
        case 8: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 4519, 4519, 2));
            break;
        }
        case 9: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 9083, 9084, 2));
            break;
        }
        case 10: {
            CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 11362, 11363, 11364, 11365, 11366, 11367, 11368, 11369, 11370, 11371, 11372, 11373, 11374, 11375, 11376, 11377, 11378, 11379, 11380, 11381, 11382, 11383, 11384, 11385, 11386, 11387, 11388, 11389, 11390, 11391, 30));
            break;
        }
        case 11:
        case 12: {
            stack(21665);
            stack(-2147483645);
            stack(-2147483643);
            stack(int0);
            stack(int1);
            stack(-1);
            stack(int3);
            stack(8742);
            stack(1);
            CC_SETONVARTRANSMIT("iiiiiiY");
            break;
        }
        case 13: {
            stack(int1);
            script21689();
            int4 = [];
            if ((int4 != -1)) {
                CC_SETONSTATTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, int4, 1));
            } else {
                stack(int1);
                script21690();
                if (BRANCH_GREATER_THAN(0)) {
                    CC_SETONSTATTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 0, 2, 1, 3, 5, 23, 4, 6, 28, 9));
                } else {
                    stack(int1);
                    script21691();
                    if (BRANCH_GREATER_THAN(0)) {
                        CC_SETONSTATTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 21, 23, 24, 25, 26, 27, 28, 29));
                    } else {
                        CC_SETONVARTRANSMIT(callback(script9128, -2147483645, -2147483643, int0, int1, -1, int3, 8742, 1));
                    };
                };
            };
            break;
        }
    };
    return;
}