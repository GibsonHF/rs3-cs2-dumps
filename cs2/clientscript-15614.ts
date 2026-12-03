//
function script15614(int0: number): void {
    var string0 = "";
    if ((IF_GETHIDE(comp(906, 152)) == true)) {  // lobbyscreen:mobile_sidemenu_blackout
        switch (varclient_6885) {
            case 0: {
                if ((script13749() == 1)) {
                    switch (TOGGLEBIT()) {
                        case 0: {
                            varclient_6885 = (varclient_6885 + 1);
                            break;
                        }
                        case 1: {
                            script3093(10005, 4040, "Pending Transaction", `Pending transactions found!<br><br>Do you wish to apply them now?<br><br>Logged in as: ${CHAT_PLAYERNAME()}`, 2608, "Yes", "No");
                            break;
                        }
                        case 2: {
                            script3093(10006, 4043, "Pending Transaction", `Attempting to apply transactions<br><br>Logged in as: ${CHAT_PLAYERNAME()}`, 18963, "", "Cancel");
                            break;
                        }
                        case 3: {
                            script3093(10007, 4037, "Pending Transaction", `Pending transaction failed to apply.<br><br>Do you wish to try again?<br><br>Logged in as: ${CHAT_PLAYERNAME()}`, 2610, "Yes", "No");
                            break;
                        }
                        case 4: {
                            script3093(10007, 4041, "Pending Transaction", `Transactions applied!<br><br>Logged in as: ${CHAT_PLAYERNAME()}`, 2607, "", "OK");
                            break;
                        }
                    };
                } else {
                    varclient_6885 = (varclient_6885 + 1);
                };
                break;
            }
            case 1: {
                string0 = script2781();
                if ((STRING_LENGTH(string0) > 0)) {
                    if ((script13749() == 0)) {
                        script3093(-3000, 4037, "Credit Card Expiry", string0, 2608, "Re-Subscribe Now", "Close");
                    } else {
                        script3093(-3000, 4037, "Credit Card Expiry", string0, 2608, "", "Close");
                    };
                };
                varclient_6885 = (varclient_6885 + 1);
                break;
            }
            default: {
                IF_SETONTIMER(callback(), int0);
                break;
            }
        };
    };
    return;
}