//
function script21755(): void {
    var int1 = script13415(varbitplayer_18994);
    if ((int1 == -1)) {
        return;
    };
    if ((struct_getparam(int1, 9558) == false)) {
        return;
    };
    var int2 = struct_getparam(53986, 3503);
    if (((int2 == comp(-1, 65535)) || (IF_GETHIDE(int2) == true))) {
        return;
    };
    var int3 = script441(varbitplayer_18994);
    var int4 = script13416(int1, int3);
    if ((int4 == -1)) {
        return;
    };
    var int5 = IF_GETWIDTH(int2);
    var int6 = IF_GETHEIGHT(int2);
    if ((((int0 == 0) && (varclient_8604 == int5)) && (varclient_8605 == int6))) {
        return;
    };
    varclient_8604 = int5;
    varclient_8605 = int6;
    script8282(int4);
    stack(struct_getparam(int4, 3456));
    stack(int0);
    script21756();
    stack(struct_getparam(int4, 3461));
    stack(int0);
    script21756();
    stack(struct_getparam(int4, 3466));
    stack(int0);
    script21756();
    stack(struct_getparam(int4, 3471));
    stack(int0);
    script21756();
    stack(struct_getparam(int4, 3476));
    stack(int0);
    script21756();
    return;
}