//
function script9059(int0: number, int1: number, int2: number, int3: number): number {
    var int0 = struct_getparam(script10405(18), 3503);
    if ((int0 == comp(-1, 65535))) {
        return;
    };
    if ((script8314(29) != -1)) {
        if ((IF_GETHIDE(comp(276, 27)) == true)) {  // toplevel_v2_mobile:chat_panel
            if ((IF_GETHIDE(int0) == false)) {
                varclient_8611 = 1;
            };
            IF_SETHIDE(true, int0);
        } else if ((varclient_8611 == true)) {
            varclient_8611 = false;
            if ((((IF_GETHIDE(comp(276, 27)) == true) && (varclient_3693 != 1)) && (varclient_3692 != 1))) {  // toplevel_v2_mobile:chat_panel
                IF_SETHIDE(false, int0);
                script9292();
            };
        };
    } else if ((varclient_8611 == true)) {
        varclient_8611 = false;
        if ((((IF_GETHIDE(comp(276, 27)) == true) && (varclient_3693 != 1)) && (varclient_3692 != 1))) {  // toplevel_v2_mobile:chat_panel
            IF_SETHIDE(false, int0);
            script9292();
        };
    };
    return;
}