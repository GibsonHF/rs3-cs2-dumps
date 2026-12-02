//
function script21440(): void {
    var int5 = dbrow_getfield(int3, 1613824, 0);
    var string0 = "";
    var string1 = "";
    var string2 = "";
    var int6 = 1;
    var int7 = 0;
    CC_DELETEALL(int1);
    string0 = "Pin Step";
    string1 = `<sprite=31687><nbsp>${string0}`;
    string2 = "Pin the step to the activity tracker.";
    if (((int5 < 0) || (int4 == 1))) {
        int6 = 0;
        int7 = 0;
    } else {
        int6 = 1;
        if ((script8229(13, int5) != -1)) {
            string0 = "Unpin Step";
            string1 = `<sprite=31690><nbsp>${string0}`;
            string2 = "Unpin the step from the activity tracker.";
            int7 = 1;
        };
    };
    script7662(int1, 0, 0, 0, 4, 0, 2, 8028, 27, 2, 0, 4476, string1, int6, 1, 0, 0);
    CC_SETOP(1, string0);
    CC_SETONMOUSEREPEAT(callback(script8799, string2, -2147483645, -2147483643));
    var int8 = 13;
    var int9 = int5;
    var int10 = 0;
    if ((int0 == 81592331)) {
        int8 = 12;
        if ((varclient_8559 != -1 as dbrow)) {
            if ((DB_GETROWTABLE(varclient_8559) == 393)) {
                int9 = dbrow_getfield(varclient_8559, 1609728, 0);
                stack(varclient_8559);
                int10 = script15967();
            } else {
                int9 = -1;
                int10 = 1;
            };
        } else {
            int9 = -1;
            int10 = 1;
        };
    } else {
        int8 = 11;
        stack(varbitclient_14892);
        stack(varbitclient_14888);
        script3822();
        int9 = [];
        script3824(int9);
        if ((script17431(2) >= 100)) {
            int10 = 1;
        };
    };
    switch (int8) {
        case 11: {
            string0 = "Pin Tier";
            string1 = `<sprite=31687><nbsp>${string0}`;
            string2 = "Pin the tier to the activity tracker.";
            break;
        }
        case 12: {
            string0 = "Pin Path";
            string1 = `<sprite=31687><nbsp>${string0}`;
            string2 = "Pin the path to the activity tracker.";
            break;
        }
    };
    if (((int9 == -1) || (int10 == 1))) {
        int6 = 0;
        int7 = 0;
    } else {
        int6 = 1;
        if ((script8229(int8, int9) != -1)) {
            switch (int8) {
                case 11: {
                    string0 = "Unpin Tier";
                    string1 = `<sprite=31690><nbsp>${string0}`;
                    string2 = "Unpin the tier from the activity tracker.";
                    break;
                }
                case 12: {
                    string0 = "Unpin Path";
                    string1 = `<sprite=31690><nbsp>${string0}`;
                    string2 = "Unpin the path from the activity tracker.";
                    break;
                }
            };
            int7 = 1;
        } else {
            int7 = 0;
        };
    };
    script7662(int1, 0, 1, 0, 4, 2, 2, 8028, 27, 2, 0, 4476, string1, int6, 1, 0, 0);
    CC_SETOP(1, string0);
    CC_SETONMOUSEREPEAT(callback(script8799, string2, -2147483645, -2147483643));
    string1 = "Directions";
    string2 = "Set a trail to the destination.";
    script10678(int3);
    if (BRANCH_EQUALS(0)) {
        int6 = 0;
        int7 = 0;
    } else if (((varplayer_13774 == int3) || (int4 == 1))) {
        int6 = 0;
        int7 = 1;
    } else {
        int6 = 1;
        int7 = 0;
    };
    script7662(int1, 0, 2, 0, 33, 1, 2, 0, 27, 1, 0, 17062, string1, int6, 1, 0, 0);
    CC_SETOP(1, "Set Trail");
    stack(21441);
    stack(-2147483645);
    stack(-2147483643);
    stack(int3);
    CC_SETONOP("iii");
    CC_SETONMOUSEREPEAT(callback(script8799, string2, -2147483645, -2147483643));
    IF_SETPOSITION(0, 8, 1, 2, int1);
    IF_SETSIZE(20, int2, 1, 0, int1);
    return;
}