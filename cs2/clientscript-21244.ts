//
function script21244(): void {
    var int2 = 0;
    var int3 = 0;
    var string0 = "";
    var string1 = "";
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 0;
    var int22 = 0;
    var int23 = 0;
    var int24 = 0;
    var int25 = 0;
    var int26 = 0;
    var int27 = 0;
    var int28 = ((24 - 18) / 2);
    CC_DELETEALL(comp(1623, 8));  // plugin_hub_parent_manage_permissions:permissions_list
    CC_DELETEALL(comp(1623, 9));  // plugin_hub_parent_manage_permissions:permissions_scrollbar
    if ((int1 == 1)) {
        CC_DELETEALL(comp(1623, 5));  // plugin_hub_parent_manage_permissions:permissions_layer
    };
    script21252();
    [int11, int12, int13] = [];
    stack(-1);
    unk11777();
    if (BRANCH_EQUALS(1)) {
        script20480(106364937, 0, 0, 0, 1, 1, 0, 0, 1, 1, 21333, "The Plugin Hub and all plugins are currently disabled. Please try again later.", -1, 1, 1);
        return;
    };
    unk12179();
    script21164();
    if (BRANCH_NOT(8)) {
        script20480(106364937, 0, 0, 0, 1, 1, 0, 0, 1, 1, 21333, "Visit the Plugin Hub using the button below to authenticate with mod.io, then you may install and enable plugins.", -1, 1, 1);
        return;
    };
    if ((int11 <= 0)) {
        script20480(106364937, 0, 0, 0, 1, 1, 0, 0, 1, 1, 21333, "Visit the Plugin Hub using the button below to install or enable plugins. Their quick-access settings may then be displayed here.", -1, 1, 1);
        return;
    };
    if ((int12 <= 0)) {
        script20480(106364937, 0, 0, 0, 1, 1, 0, 0, 1, 1, 21333, "None of your installed plugins are enabled.<br><br>Visit the Plugin Hub using the button below to enable your plugins.", -1, 1, 1);
        return;
    };
    if ((int13 <= 0)) {
        script20480(106364937, 0, 0, 0, 1, 1, 0, 0, 1, 1, 21333, "None of your enabled plugins populate this window.<br><br>Visit the Plugin Hub using the button below to install or enable other plugins.", -1, 1, 1);
        return;
    };
    if ((int0 == -1)) {
        var int0 = varbitplayer_62212;
    };
    stack(int0);
    script21249();
    [int4, int5, int6, int7, int8] = [];
    stack(int0);
    stack(int4);
    stack(int5);
    script21250();
    stack(int13);
    stack(int8);
    stack(varclient_8508);
    script21246();
    [int16, int14, int15, int17, int18, int26, int27] = [];
    varclient_8508 = int16;
    int9 = 0;
    int10 = 0;
    if ((int26 == 1)) {
        stack(int19);
        stack(int6);
        stack(int9);
        stack(int10);
        stack(int0);
        script21245();
        [int22, int23] = [];
        stack(106364936);
        stack(int22);
        stack(int23);
        stack(int0);
        stack(-1);
        stack(int17);
        stack("Previous");
        script21247();
        int19 = (int19 + 1);
    };
    while ((int2 < int11)) {
        stack(int2);
        unk12028();
        int3 = [];
        stack(int3);
        script21253();
        if (BRANCH_EQUALS(1)) {
            if (((int21 >= int16) && (int20 < int14))) {
                stack(int3);
                stack(6);
                stack(-1);
                unk11677();
                string0 = [];
                script1917(int3);
                string1 = [];
                stack(int19);
                stack(int6);
                stack(int9);
                stack(int10);
                stack(int0);
                script21245();
                [int22, int23] = [];
                int24 = IF_GETNEXTSUBID(comp(1623, 8));  // plugin_hub_parent_manage_permissions:permissions_list
                if ((int3 == varclient_8509)) {
                    int25 = 1;
                } else {
                    int25 = 0;
                };
                script7853(106364936, int24, int22, int23, 0, 0, 24, 24, 0, 0, 14908, "", 1, 1, 1, int25);
                if ((CC_FIND(comp(1623, 8), int24) == 1)) {  // plugin_hub_parent_manage_permissions:permissions_list
                    CC_SETOPBASE(string0);
                    CC_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -2147483643));
                    CC_SETOP(1, "Open");
                    stack(21251);
                    stack(int3);
                    stack(-2147483645);
                    stack(-2147483643);
                    CC_SETONOP("iii");
                    CC_SETNOCLICKTHROUGH(true);
                    cc_setparam(9501, int3);
                    if ((STRING_LENGTH(string1) == 0)) {
                        stack(string0);
                        script21254();
                        CC_SETTEXT();
                    } else {
                        script2994(106364936, IF_GETNEXTSUBID(comp(1623, 8)), (int22 + int28), (int23 + int28), 0, 0, 18, 18, 0, 0, -1);  // plugin_hub_parent_manage_permissions:permissions_list
                        stack(int3);
                        stack(string1);
                        stack(0);
                        unk11465();
                    };
                };
                int20 = (int20 + 1);
                int19 = (int19 + 1);
            };
            int21 = (int21 + 1);
        };
        int2 = (int2 + 1);
    };
    if ((int27 == 1)) {
        stack(int19);
        stack(int6);
        stack(int9);
        stack(int10);
        stack(int0);
        script21245();
        [int22, int23] = [];
        stack(106364936);
        stack(int22);
        stack(int23);
        stack(int0);
        stack(1);
        stack(int18);
        stack("Next");
        script21247();
    };
    return;
}