//
function script21336(): void {
    varplayer_13772 = -1;
    varclient_8555 = varplayer_13769;
    varclient_8556 = varplayer_13770;
    stack(21340);
    stack(6901);
    stack(6901);
    stack(6902);
    stack(6902);
    stack(1269);
    stack(1269);
    stack(8738);
    stack(8738);
    stack(8739);
    stack(8739);
    stack(10);
    IF_SETONVARTRANSMIT("Y", comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    varclient_8560 = false;
    script21347();
    varbitclient_14909 = [];
    varbitclient_14910 = varbitclient_14909;
    stack(varbitclient_14888);
    stack(0);
    script21346();
    stack(varbitclient_14888);
    stack(-1);
    stack(varbitclient_14890);
    stack(-1);
    script21427();
    if ((script6431() == 1)) {
        IF_SETPINCHDEADZONE(5, 57016337);
        stack(3);
        stack(57016337);
        IF_SETPINCHFLAGS();
        stack(21344);
        stack(-2147483646);
        stack("i");
        stack(57016337);
        IF_SETONVERTICALPINCH();
        stack(21344);
        stack(-2147483647);
        stack("i");
        stack(57016337);
        IF_SETONHORIZONTALPINCH();
        script21337();
    } else {
        stack(21344);
        stack(-2147483646);
        IF_SETONSCROLLWHEEL("i", 57016337);
    };
    script21383();
    return;
}