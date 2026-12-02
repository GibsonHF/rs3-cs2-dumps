//
function script12004(int0: number, int1: number, int2: number, int3: number, int4: number, string0: string): void {
    if ((CC_FIND(int0, int3) == 1)) {
        if ((script6431() == 0)) {
            CC_SETDRAGDEADZONE(5);
            CC_SETDRAGDEADTIME(5);
        } else {
            CC_SETDRAGDEADZONE(20);
            CC_SETDRAGDEADTIME(5);
        };
        CC_SETCLICKMASK(0);
        if ((int0 == comp(1890, 38))) {  // prayer_quick_preset_interface:prayer_buttons
            CC_SETOP(1, "Toggle");
            CC_SETONOP(callback(script8499, -2147483645, -2147483643));
            stack(21794);
            stack(-2147483645);
            stack(-2147483643);
            stack(-2147483642);
            stack(-2147483641);
            CC_SETONDRAGCOMPLETE("iiii");
            CC_SETONMOUSEREPEAT(callback(script8448, int1, -2147483645, -2147483643));
            cc_setparam(7540, 1);
            cc_setparam(7544, int1);
            CC_SETONMOUSELEAVE(callback(script8805));
        } else {
            CC_SETOP(1, string0);
            stack(21794);
            stack(-2147483645);
            stack(-2147483643);
            stack(-2147483642);
            stack(-2147483641);
            CC_SETONDRAGCOMPLETE("iiii");
            cc_setparam(7540, 1);
            cc_setparam(7544, int1);
            CC_SETONMOUSEREPEAT(callback(script8448, int1, -2147483645, -2147483643));
            CC_SETONSTATTRANSMIT(callback(script52, int1, -2147483645, -2147483643, 5, 1));
            CC_SETONMOUSELEAVE(callback(script8805));
            CC_SETONVARTRANSMIT(callback(script49, int0, struct_getparam(int2, 8128), int3, int1, 3272, 3273, 3275, 5859, 4));
            if ((IF_FIND(comp(1458, 42)) == 1)) {  // toplevel_v2_prayer:header_button_layer
                CC_SETHIDE(false);
                CC_SETONVARTRANSMIT(callback(script7820, int0, int4, 6773, 6773, 6773, 5840, 2393, 1096, 11087, 7));
                CC_SETONSTATTRANSMIT(callback(script7820, int0, int4, 5, 1));
            };
        };
    };
    return;
}