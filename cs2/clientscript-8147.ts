//
function script8147(int0: number): void {
    var int1 = 0;
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    if ((int0 == 1)) {
        if ((varbitclient_62589 == 0)) {
            int1 = 1;
            varbitclient_62589 = 255;
        };
        if ((varbitclient_62590 == 0)) {
            int2 = 1;
            varbitclient_62590 = 255;
        };
        if ((varbitclient_62591 == 0)) {
            int3 = 1;
            varbitclient_62591 = 255;
        };
        if ((varbitclient_62592 == 0)) {
            int4 = 1;
            varbitclient_62592 = 255;
        };
        if ((((((((((((varbitclient_29617 == 1) && (varbitclient_20175 == 2)) && (varbitclient_20178 == 3)) && (varbitclient_29508 == 0)) && (varbitclient_30654 == 0)) && (varbitclient_30657 == 0)) && (int1 == 1)) && (int2 == 1)) && (int3 == 1)) && (script17672(4, 8) == 0)) && (script17672(5, 8) == 0))) {
            varbitclient_20175 = 1;
            varbitclient_29617 = 4;
            varbitclient_20178 = 5;
        };
        if ((int1 == 1)) {
            script17674(2, 22);
        };
        if ((int2 == 1)) {
            script17674(2, 17);
        };
        if (((((((int4 == 1) && (varbitclient_29617 == 4)) && (varbitclient_20178 == 5)) && (varbitclient_29508 == 0)) && (varbitclient_30657 == 0)) && (script17672(7, 8) == 0))) {
            if ((int3 == 1)) {
                if ((script17672(6, 8) == 0)) {
                    varbitclient_29617 = 5;
                    varbitclient_20178 = 6;
                    varbitclient_62591 = 7;
                    int3 = 0;
                } else if (((varbitclient_62591 == 6) && (varbitclient_62595 == 0))) {
                    varbitclient_29617 = 5;
                    varbitclient_20178 = 6;
                    varbitclient_62591 = 7;
                    int3 = 0;
                };
            } else if (((varbitclient_62591 == 6) && (varbitclient_62595 == 0))) {
                varbitclient_29617 = 5;
                varbitclient_20178 = 6;
                varbitclient_62591 = 7;
                int3 = 0;
            };
        };
        if ((int3 == 1)) {
            script17674(2, 13);
        };
        if ((int4 == 1)) {
            script17674(2, 21);
        };
        script8844(1, script8825(2, 3), 93782019, -1);
        script8844(2, script8825(2, 22), 93782019, -1);
        script8844(3, script8825(2, 17), 93782019, -1);
        script8844(4, script8825(2, 21), 93782019, -1);
        script8844(5, script8825(2, 1), 93782019, -1);
        script8844(6, script8825(2, 7), 93782019, -1);
        script8844(7, script8825(2, 13), 93782019, -1);
        script8844(8, script8825(2, 12), 93782019, -1);
        IF_SETONVARTRANSMIT(callback(script20346, 1, 12314, 1), comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
    } else {
        IF_SETOPKEY(1, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(2, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(3, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(4, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(5, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(6, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(7, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETOPKEY(8, 0, 0, comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
        IF_SETONVARTRANSMIT(callback(), comp(1431, 3));  // toplevel_v2_ribbon:parent_listener
    };
    return;
}