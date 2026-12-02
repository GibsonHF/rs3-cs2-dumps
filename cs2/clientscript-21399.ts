//
function script21399(): void {
    if ((IF_GETWIDTH(comp(1245, 2)) <= 0)) {  // dxp_token_info:info
        stack(21400);
        stack(int0);
        stack(int1);
        IF_SETONTIMER("ii", comp(1245, 1));  // dxp_token_info:background_holder
        return;
    };
    if ((int0 == -1)) {
        IF_SETONTIMER(callback(), comp(1245, 1));  // dxp_token_info:background_holder
        script21395();
        return;
    };
    var int2 = 81592326;
    var int3 = 81592329;
    if ((int1 == 0)) {
        CC_DELETEALL(int3);
    };
    IF_SETONTIMER(callback(), comp(1245, 1));  // dxp_token_info:background_holder
    stack(int2);
    stack(int3);
    stack(int0);
    stack(int1);
    script21401();
    return;
}