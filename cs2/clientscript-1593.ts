//
function script1593(int0: number, int1: number): void {
    var int2 = script8049(int1, 72679463);
    var int3 = script8049(int1, 72679462);
    var int4 = script8049(int1, 72679457);
    var int5 = script8049(int1, 72679458);
    var int6 = script8049(int1, 72679460);
    var int7 = script8049(int1, 72679461);
    var int8 = script8049(int1, 72679459);
    var int9 = script8049(int1, 72679445);
    var int10 = script8049(int1, 72679446);
    var int11 = script8049(int1, 72679442);
    var int12 = IF_GETWIDTH(int2);
    if ((varbitplayer_38842 == 1)) {
        var int0 = SCALE(IF_GETWIDTH(int3), 4, 3);
        IF_SETDRAGGABLE(comp(-1, 65535), -1, int2);
        IF_CLEARSCRIPTHOOKS(int2);
    } else {
        if ((int0 < 0)) {
            int0 = IF_GETX(int2);
        };
        int0 = MAX(0, MIN(int0, (IF_GETWIDTH(int3) - int12)));
        if ((IF_GETWIDTH(int3) > 0)) {
            varclient_1505 = int0;
        };
    };
    IF_SETPOSITION(int0, 0, 0, 0, int2);
    var int13 = 0;
    var int14 = script3365(int3);
    var int15 = (int0 + (int14 - script3365(int4)));
    var int16 = (IF_GETWIDTH(int6) - ((int0 + (int14 - script3365(int6))) + int12));
    var string0 = "";
    var string1 = "";
    var string2 = "";
    var int17 = 18;
    var int18 = 26 as fontmetrics;
    if ((varbitplayer_38842 == 1)) {
        int17 = 27;
        int18 = 32 as fontmetrics;
    };
    var string3 = "";
    var string4 = "";
    var int19 = 0;
    var int20 = 0;
    var int21 = -1 as graphic;
    var int22 = 0;
    var int23 = 0;
    var int24 = 0;
    var int25 = 0;
    var int26 = 0;
    var int27 = (IF_GETHEIGHT(int9) / int17);
    var int28 = CLAN_GETCHATCOUNT();
    if ((int28 > 0)) {
        IF_SETTEXT(`${TOSTRING_LOCALISED(int28, 1)}/${TOSTRING_LOCALISED(500, 1)}`, script8049(int1, 72679443));
    } else {
        IF_SETTEXT("", script8049(int1, 72679443));
    };
    if ((int28 > 0)) {
        IF_SETHIDE(true, script8049(int1, 72679447));
        while ((int13 < int28)) {
            string1 = CLAN_GETCHATUSERNAME(int13);
            string2 = CLAN_GETCHATUSERNAME_UNFILTERED(int13);
            int20 = CLAN_GETCHATUSERWORLD(int13);
            int26 = CLAN_GETCHATUSERRANK(int13);
            if ((int20 < 300)) {
                string3 = inttostring(int20, 10);
                int19 = ((2 + 24) + 2);
                string4 = `RuneScape ${string3}`;
                [string4, int22, int23] = script6305(string4, int20);
                if ((int22 == -1)) {
                    if ((int23 <= 0)) {
                        int21 = 23848 as graphic;
                    } else {
                        int21 = enum_getvalue(0, 23, 1810 as cs2enum, int23);
                    };
                } else if ((TESTBIT(int22, 24) == 1)) {
                    int21 = 35198 as graphic;
                } else if ((TESTBIT(int22, 16) == 1)) {
                    int21 = 23849 as graphic;
                } else {
                    int21 = enum_getvalue(0, 23, 1810 as cs2enum, int23);
                };
            } else if ((int20 >= 300)) {
                if ((int20 < 600)) {
                    string3 = inttostring(int20, 10);
                    string4 = `Old School ${inttostring(int20, 10)}`;
                    int19 = ((2 + 24) + 2);
                    int21 = 131 as graphic;
                } else if ((int20 >= 1100)) {
                    if ((int20 <= 1200)) {
                        string3 = "Lobby";
                        int19 = 0;
                        string4 = "Lobby";
                        int21 = -1 as graphic;
                    } else {
                        string3 = inttostring(int20, 10);
                        int19 = 0;
                        string4 = `World ${inttostring(int20, 10)}`;
                        int21 = -1 as graphic;
                    };
                } else {
                    string3 = inttostring(int20, 10);
                    int19 = 0;
                    string4 = `World ${inttostring(int20, 10)}`;
                    int21 = -1 as graphic;
                };
            } else if ((int20 >= 1100)) {
                if ((int20 <= 1200)) {
                    string3 = "Lobby";
                    int19 = 0;
                    string4 = "Lobby";
                    int21 = -1 as graphic;
                } else {
                    string3 = inttostring(int20, 10);
                    int19 = 0;
                    string4 = `World ${inttostring(int20, 10)}`;
                    int21 = -1 as graphic;
                };
            } else {
                string3 = inttostring(int20, 10);
                int19 = 0;
                string4 = `World ${inttostring(int20, 10)}`;
                int21 = -1 as graphic;
            };
            if ((STRINGWIDTH(string3, int18) > int16)) {
                string3 = "...";
            };
            if ((CC_FIND(int4, int13) == 1)) {
                int14 = (int15 - CC_GETX());
                CC_SETSIZE(int14, int17, 0, 0);
                if ((STRINGWIDTH(string1, int18) > int14)) {
                    CC_SETONMOUSEREPEAT(callback(script8799, string1, -2147483645, -2147483643));
                } else {
                    CC_SETONMOUSEREPEAT(callback());
                };
                CC_SETONOP(callback(script202, string1, string2, -2147483644, int13));
                CC_SETLINKFRIENDCHAT(int13);
                CC_SETTEXT(string1);
                script1595(int13, string1, string2);
                CC_SETHIDE(false);
            };
            IF_SETSIZE(int16, 0, 0, 1, int6);
            IF_SETSIZE(int16, 0, 0, 1, int7);
            IF_SETSIZE(int16, 0, 0, 1, int8);
            if ((CC_FIND(int6, int13) == 1)) {
                CC_SETCOLOUR(script12799(int20, MAP_WORLD(), 3979038, 16777060));
                CC_SETHIDE(false);
            };
            if ((CC_FIND(int8, int13) == 1)) {
                if ((int19 <= 0)) {
                    CC_SETHIDE(true);
                } else {
                    CC_SETGRAPHIC(int21);
                    CC_SETONMOUSEREPEAT(callback(script3127, string4, -2147483645, -2147483643, int1, int6));
                    CC_SETHIDE(false);
                };
            };
            if ((CC_FIND(int7, int13) == 1)) {
                CC_SETPOSITION(int19, CC_GETY(), 0, 0);
                CC_SETTEXT(string3);
                CC_SETONMOUSEREPEAT(callback(script3127, string4, -2147483645, -2147483643, int1, int6));
                if ((int20 == 0)) {
                    CC_SETCOLOUR(14507070);
                } else if ((int20 == MAP_WORLD())) {
                    CC_SETCOLOUR(3979038);
                } else {
                    CC_SETCOLOUR(16777060);
                };
                CC_SETHIDE(false);
            };
            if ((CC_FIND(int5, int13) == 1)) {
                string3 = `Rank: ${enum_getvalue(0, 36, 5853 as cs2enum, int26)}`;
                CC_SETGRAPHIC(script1599(int26));
                CC_SETONMOUSEREPEAT(callback(script8799, string3, -2147483645, -2147483643));
                CC_SETHIDE(false);
            };
            int13 = (int13 + 1);
        };
        int24 = IF_GETSCROLLY(int9);
        int25 = (MAX(int13, int27) * int17);
        while ((int13 < 500)) {
            if ((CC_FIND(int4, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int6, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int8, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int7, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int5, int13) == 1)) {
                CC_SETHIDE(true);
            };
            int13 = (int13 + 1);
        };
        IF_SETONRESIZE(callback(script2397, CLAN_GETCHATDISPLAYNAME(), CLAN_GETCHATOWNERNAME(), int1, -2147483645), int11);
        IF_CALLONRESIZE(int11);
        IF_SETOP(1, "Leave chat", script8049(int1, 72679437));
        IF_SETGRAPHIC(6255 as graphic, script8049(int1, 72679465));
        string4 = "Leave Friends Chat channel";
        IF_SETONMOUSEREPEAT(callback(script8799, string4, -2147483645, -2147483643), script8049(int1, 72679437));
        IF_SETHIDE(false, int2);
        if ((int25 > IF_GETHEIGHT(int9))) {
            script7791(int10, int9);
            IF_SETHIDE(false, script8049(int1, 72679446));
            IF_SETSIZE(16, 64, 1, 1, int9);
            IF_SETSCROLLSIZE(IF_GETWIDTH(int9), int25, int9);
            if ((int24 > int25)) {
                int24 = int25;
            };
            IF_SETSCROLLPOS(0, int24, int9);
            script72(int10, int9, int24);
        } else {
            IF_SETHIDE(true, script8049(int1, 72679446));
            IF_SETSIZE(0, 64, 1, 1, int9);
            IF_SETSCROLLSIZE(0, 0, int9);
            IF_SETSCROLLPOS(0, 0, int9);
            script72(int10, int9, 0);
        };
    } else {
        string0 = "Not in chat";
        string4 = "Join a Friends Chat channel";
        IF_SETHIDE(false, script8049(int1, 72679447));
        IF_SETHIDE(true, script8049(int1, 72679446));
        while ((int13 < 500)) {
            if ((CC_FIND(int4, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int6, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int8, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int7, int13) == 1)) {
                CC_SETHIDE(true);
            };
            if ((CC_FIND(int5, int13) == 1)) {
                CC_SETHIDE(true);
            };
            int13 = (int13 + 1);
        };
        IF_SETONRESIZE(callback(script2397, string0, string1, int1, -2147483645), int11);
        IF_CALLONRESIZE(int11);
        IF_SETOP(1, "Join chat", script8049(int1, 72679437));
        IF_SETGRAPHIC(6256 as graphic, script8049(int1, 72679465));
        IF_SETONMOUSEREPEAT(callback(script8799, string4, -2147483645, -2147483643), script8049(int1, 72679437));
        IF_SETHIDE(true, int2);
        IF_CLEAROPS(int2);
        IF_SETONMOUSEREPEAT(callback(), script8049(int1, 72679442));
    };
    return;
}