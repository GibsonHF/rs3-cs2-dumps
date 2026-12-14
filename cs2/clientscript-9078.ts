//
function script9078(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number, int6: number, int7: number): number {
    if ((script6431() == 0)) {
        return;
    };
    var int0 = 0;
    if ((IF_FIND(comp(279, 12)) == 1)) {  // mobile_ribbon_left:drops_wrapper
        if (((script8314(29) != -1) || (varclient_8610 == true))) {
            int0 = 1;
        };
        if ((CC_FIND(comp(279, 12), 0) == 0)) {  // mobile_ribbon_left:drops_wrapper
            CC_CREATE(comp(279, 12), 5, 0);  // mobile_ribbon_left:drops_wrapper
        };
        CC_SETPOSITION(0, 0, 0, 0);
        CC_SETSIZE(0, 0, 1, 1);
        if ((int0 == 1)) {
            CC_SETGRAPHIC(13355 as graphic);
            IF_SETOP(1, "Close", comp(279, 12));  // mobile_ribbon_left:drops_wrapper
        } else {
            CC_SETGRAPHIC(13354 as graphic);
            IF_SETOP(1, "Open", comp(279, 12));  // mobile_ribbon_left:drops_wrapper
        };
    };
    return;
}