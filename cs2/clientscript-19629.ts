//
function script19629(): void {
    var int0 = script10405(17);
    var int1 = struct_getparam(int0, 3506);
    var int2 = struct_getparam(int0, 3509);
    var int3 = script8372(int2, 17);
    if ((CC_FIND(int1, 14) == 1)) {
        CC_SETTEXT(struct_getparam(int0, 3493));
    };
    if ((CC_FIND(int1, 15) == 1)) {
        stack(int0);
        script21109();
        CC_SETGRAPHIC();
    };
    if ((varbitplayer_27169 == 1)) {
        if ((int3 != -1)) {
            if ((script8374(int2) > 1)) {
                if ((CC_FIND(int2, (script8373(int3) + 1)) == 1)) {
                    CC_SETGRAPHIC(script13858(int0, 1, 0, 4, 1));
                };
            } else {
                script8411(17, 0);
            };
        } else {
            script8411(17, 0);
        };
    } else {
        script8411(17, 0);
    };
    script13842(17);
    return;
}