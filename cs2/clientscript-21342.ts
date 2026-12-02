//
function script21342(): void {
    IF_SETONTIMER(callback(), comp(870, 1));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_background
    if ((IF_FIND(comp(870, 8)) == 1)) {  // trh56_dragon_pendant_metalic_abilities:ability2
        stack(57016329);
        stack(57016328);
        stack(cc_getparam(8060));
        stack(-1);
        stack(varbitclient_14888);
        stack(1);
        script21530();
    };
    if (((CC_FIND[1](comp(870, 27), 0) == 1) && (IF_FIND(comp(870, 27)) == 1))) {
        script19620(57016348, 57016347, cc_getparam(8060), -1, -1, 0, 0, cc_getparam(8056));
    };
    var int1 = 2;
    if ((int0 == 1)) {
        int1 = 3;
    };
    stack(varbitclient_14888);
    stack(int1);
    script21346();
    stack(varbitclient_14888);
    stack(-1);
    stack(varbitclient_14890);
    stack(-1);
    script21427();
    stack(int0);
    stack(57016349);
    stack(57016351);
    script21398();
    script21409();
    return;
}