//
function script21572(): void {
    var string0 = "";
    var int3 = -1;
    switch (int0) {
        case 27: {
            if (((((varbitplayer_30223 < 105) && (STAT_BASE(12 as stat) >= 80)) && (STAT_BASE(25 as stat) >= 80)) && (STAT_BASE(13 as stat) >= 80))) {
                int3 = 26544;
                string0 = "Visit the <col=FFCB05>Invention Guild</col> north-east of the <col=FFCB05>Falador lodestone</col> to get started.";
                stack(int2);
                stack(string0);
                stack(int3);
                script21571();
                return;
            };
            break;
        }
        case 17: {
            if ((int1 == 5)) {
                string0 = "Potency of an incense affects how powerful its effect is. Potency starts at 1 when incense is lit and will increase every 10 minutes, capping at 4, as long as the incense doesn't run out. Overloading incense means it starts at full potency, but uses 6 incense sticks in the process.";
                stack(int2);
                stack(string0);
                stack(int3);
                script21571();
                return;
            };
            break;
        }
        case 28: {
            if ((varbitplayer_46463 < 100)) {
                int3 = 10785;
                string0 = "Visit the <col=FFCB05>Archaeology campus</col> east of the <col=FFCB05>Varrock lodestone</col> to get started.";
                stack(int2);
                stack(string0);
                stack(int3);
                script21571();
                return;
            };
            switch (int1) {
                case 5:
                case 6:
                case 7:
                case 8:
                case 9:
                case 10:
                case 11: {
                    break;
                }
                case 12: {
                    break;
                }
                case 13: {
                    string0 = "Relics are objects of immense power which can be found on your archaeological journey.<br>The power that is contained within these relics can be harnessed by offering them to the <col=FFCB05>Monolith</col> at the <col=FFCB05>Archaeology campus</col>.";
                    stack(int2);
                    stack(string0);
                    stack(int3);
                    script21571();
                    return;
                }
            };
            break;
        }
    };
    stack(int2);
    return;
}