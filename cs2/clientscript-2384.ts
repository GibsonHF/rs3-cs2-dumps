//
function script2384(int0: number, int1: number): number {
    var int2 = -1;
    var int3 = -1 as cs2enum;
    if ((varbitplayer_27169 == 1)) {
        if ((script6431() == 0)) {
            if ((script3825() == 1)) {
                switch (int0) {
                    case 0: {
                        int2 = 48;
                        break;
                    }
                    case 1: {
                        int2 = 0;
                        break;
                    }
                    case 2: {
                        int2 = 49;
                        break;
                    }
                    case 3: {
                        int2 = 2;
                        break;
                    }
                    case 4: {
                        int2 = 3;
                        break;
                    }
                    case 5: {
                        int2 = 4;
                        break;
                    }
                    case 6: {
                        int2 = 5;
                        break;
                    }
                    case 7: {
                        int2 = 12;
                        break;
                    }
                    case 8: {
                        int2 = 29;
                        break;
                    }
                    case 9: {
                        int2 = 14;
                        break;
                    }
                    case 10: {
                        int2 = 15;
                        break;
                    }
                    case 11: {
                        int2 = 9;
                        break;
                    }
                    case 12: {
                        int2 = 10;
                        break;
                    }
                    case 13: {
                        int2 = 32;
                        break;
                    }
                    case 14: {
                        int2 = script2390(1);
                        break;
                    }
                    case 15: {
                        int2 = script2390(7);
                        break;
                    }
                    case 16: {
                        int2 = 47;
                        break;
                    }
                    case 17: {
                        int2 = script2390(9);
                        break;
                    }
                };
            } else if ((script15532(0) == 1)) {
                if ((varplayer_9773 != -1 as dbrow)) {
                    int3 = dbrow_getfield(varplayer_9773, 507936, 0);
                    if ((int3 != -1 as cs2enum)) {
                        int2 = enum_getvalue(0, 0, int3, int0);
                    };
                } else {
                    switch (int0) {
                        case 0: {
                            int2 = 48;
                            break;
                        }
                        case 1: {
                            int2 = 0;
                            break;
                        }
                        case 2: {
                            int2 = 49;
                            break;
                        }
                        case 3: {
                            int2 = 2;
                            break;
                        }
                        case 4: {
                            int2 = 3;
                            break;
                        }
                        case 5: {
                            int2 = 4;
                            break;
                        }
                        case 6: {
                            int2 = 5;
                            break;
                        }
                        case 7: {
                            int2 = 12;
                            break;
                        }
                        case 8: {
                            int2 = 29;
                            break;
                        }
                        case 9: {
                            int2 = 14;
                            break;
                        }
                        case 10: {
                            int2 = 15;
                            break;
                        }
                        case 11: {
                            int2 = 9;
                            break;
                        }
                        case 12: {
                            int2 = 10;
                            break;
                        }
                        case 13: {
                            int2 = 32;
                            break;
                        }
                        case 14: {
                            int2 = script2390(1);
                            break;
                        }
                        case 15: {
                            int2 = script2390(7);
                            break;
                        }
                        case 16: {
                            int2 = 47;
                            break;
                        }
                        case 17: {
                            int2 = script2390(9);
                            break;
                        }
                    };
                };
            } else {
                switch (int0) {
                    case 0: {
                        int2 = 48;
                        break;
                    }
                    case 1: {
                        int2 = 0;
                        break;
                    }
                    case 2: {
                        int2 = 49;
                        break;
                    }
                    case 3: {
                        int2 = 2;
                        break;
                    }
                    case 4: {
                        int2 = 3;
                        break;
                    }
                    case 5: {
                        int2 = 4;
                        break;
                    }
                    case 6: {
                        int2 = 5;
                        break;
                    }
                    case 7: {
                        int2 = 12;
                        break;
                    }
                    case 8: {
                        int2 = 29;
                        break;
                    }
                    case 9: {
                        int2 = 14;
                        break;
                    }
                    case 10: {
                        int2 = 15;
                        break;
                    }
                    case 11: {
                        int2 = 9;
                        break;
                    }
                    case 12: {
                        int2 = 10;
                        break;
                    }
                    case 13: {
                        int2 = 32;
                        break;
                    }
                    case 14: {
                        int2 = script2390(1);
                        break;
                    }
                    case 15: {
                        int2 = script2390(7);
                        break;
                    }
                    case 16: {
                        int2 = 47;
                        break;
                    }
                    case 17: {
                        int2 = script2390(9);
                        break;
                    }
                };
            };
        } else if ((script6431() == 1)) {
            if (((script9908() == 1) && (script8292(9, 5) == 0))) {
                var int0 = (int0 - 1);
            };
            switch (int0) {
                case -1: {
                    int2 = 17;
                    break;
                }
                case 0: {
                    int2 = 2;
                    break;
                }
                case 1: {
                    int2 = 3;
                    break;
                }
                case 2: {
                    int2 = 0;
                    break;
                }
                case 3: {
                    int2 = 6;
                    break;
                }
                case 4: {
                    int2 = 34;
                    break;
                }
                case 5: {
                    int2 = 4;
                    break;
                }
                case 6: {
                    int2 = 12;
                    break;
                }
                case 7: {
                    int2 = 29;
                    break;
                }
                default: {
                    return -1;
                }
            };
        } else if ((int1 == 0)) {
            switch (int0) {
                case 0: {
                    int2 = 48;
                    break;
                }
                case 1: {
                    int2 = 0;
                    break;
                }
                case 2: {
                    int2 = 49;
                    break;
                }
                case 3: {
                    int2 = 2;
                    break;
                }
                case 4: {
                    int2 = 3;
                    break;
                }
                case 5: {
                    int2 = 4;
                    break;
                }
                case 6: {
                    int2 = script2390(2);
                    break;
                }
                case 7: {
                    int2 = 12;
                    break;
                }
                case 8: {
                    int2 = 29;
                    break;
                }
                case 9: {
                    int2 = 14;
                    break;
                }
                case 10: {
                    int2 = script2390(4);
                    break;
                }
                case 11: {
                    int2 = 9;
                    break;
                }
                case 12: {
                    int2 = 10;
                    break;
                }
                case 13: {
                    int2 = 32;
                    break;
                }
                case 14: {
                    int2 = script2390(1);
                    break;
                }
                case 15: {
                    int2 = script2390(7);
                    break;
                }
                case 16: {
                    int2 = 47;
                    break;
                }
                case 17: {
                    int2 = script2390(9);
                    break;
                }
            };
        } else {
            switch (int0) {
                case 0: {
                    int2 = varbitclient_21788;
                    break;
                }
                case 1: {
                    int2 = varbitclient_21789;
                    break;
                }
                case 2: {
                    int2 = varbitclient_21790;
                    break;
                }
                case 3: {
                    int2 = varbitclient_21791;
                    break;
                }
                case 4: {
                    int2 = varbitclient_21792;
                    break;
                }
                case 5: {
                    int2 = varbitclient_21793;
                    break;
                }
                case 6: {
                    int2 = varbitclient_21794;
                    break;
                }
                case 7: {
                    int2 = varbitclient_21795;
                    break;
                }
                case 8: {
                    int2 = varbitclient_21796;
                    break;
                }
                case 9: {
                    int2 = varbitclient_21797;
                    break;
                }
                case 10: {
                    int2 = varbitclient_21798;
                    break;
                }
                case 11: {
                    int2 = varbitclient_21799;
                    break;
                }
                case 12: {
                    int2 = varbitclient_21800;
                    break;
                }
                case 13: {
                    int2 = varbitclient_21801;
                    break;
                }
                case 14: {
                    int2 = varbitclient_21802;
                    break;
                }
                case 15: {
                    int2 = varbitclient_21803;
                    break;
                }
                case 16: {
                    int2 = varbitclient_21804;
                    break;
                }
                case 17: {
                    int2 = varbitclient_21805;
                    break;
                }
                case 18: {
                    int2 = varbitclient_21806;
                    break;
                }
                case 19: {
                    int2 = varbitclient_21807;
                    break;
                }
                case 20: {
                    int2 = varbitclient_21808;
                    break;
                }
                case 21: {
                    int2 = varbitclient_21809;
                    break;
                }
                case 22: {
                    int2 = varbitclient_21810;
                    break;
                }
                case 23: {
                    int2 = varbitclient_21811;
                    break;
                }
                case 24: {
                    int2 = varbitclient_21812;
                    break;
                }
                case 25: {
                    int2 = varbitclient_21813;
                    break;
                }
                case 26: {
                    int2 = varbitclient_21814;
                    break;
                }
                case 27: {
                    int2 = varbitclient_21815;
                    break;
                }
                case 28: {
                    int2 = varbitclient_34113;
                    break;
                }
                case 29: {
                    int2 = varbitclient_35416;
                    break;
                }
                default: {
                    return -1;
                }
            };
            int2 = (int2 - 1);
        };
    } else if ((script6431() == 1)) {
        if (((script9908() == 1) && (script8292(9, 5) == 0))) {
            int0 = (int0 - 1);
        };
        switch (int0) {
            case -1: {
                int2 = 17;
                break;
            }
            case 0: {
                int2 = 2;
                break;
            }
            case 1: {
                int2 = 3;
                break;
            }
            case 2: {
                int2 = 0;
                break;
            }
            case 3: {
                int2 = 6;
                break;
            }
            case 4: {
                int2 = 34;
                break;
            }
            case 5: {
                int2 = 4;
                break;
            }
            case 6: {
                int2 = 12;
                break;
            }
            case 7: {
                int2 = 29;
                break;
            }
            default: {
                return -1;
            }
        };
    } else if ((int1 == 0)) {
        switch (int0) {
            case 0: {
                int2 = 48;
                break;
            }
            case 1: {
                int2 = 0;
                break;
            }
            case 2: {
                int2 = 49;
                break;
            }
            case 3: {
                int2 = 2;
                break;
            }
            case 4: {
                int2 = 3;
                break;
            }
            case 5: {
                int2 = 4;
                break;
            }
            case 6: {
                int2 = script2390(2);
                break;
            }
            case 7: {
                int2 = 12;
                break;
            }
            case 8: {
                int2 = 29;
                break;
            }
            case 9: {
                int2 = 14;
                break;
            }
            case 10: {
                int2 = script2390(4);
                break;
            }
            case 11: {
                int2 = 9;
                break;
            }
            case 12: {
                int2 = 10;
                break;
            }
            case 13: {
                int2 = 32;
                break;
            }
            case 14: {
                int2 = script2390(1);
                break;
            }
            case 15: {
                int2 = script2390(7);
                break;
            }
            case 16: {
                int2 = 47;
                break;
            }
            case 17: {
                int2 = script2390(9);
                break;
            }
        };
    } else {
        switch (int0) {
            case 0: {
                int2 = varbitclient_21788;
                break;
            }
            case 1: {
                int2 = varbitclient_21789;
                break;
            }
            case 2: {
                int2 = varbitclient_21790;
                break;
            }
            case 3: {
                int2 = varbitclient_21791;
                break;
            }
            case 4: {
                int2 = varbitclient_21792;
                break;
            }
            case 5: {
                int2 = varbitclient_21793;
                break;
            }
            case 6: {
                int2 = varbitclient_21794;
                break;
            }
            case 7: {
                int2 = varbitclient_21795;
                break;
            }
            case 8: {
                int2 = varbitclient_21796;
                break;
            }
            case 9: {
                int2 = varbitclient_21797;
                break;
            }
            case 10: {
                int2 = varbitclient_21798;
                break;
            }
            case 11: {
                int2 = varbitclient_21799;
                break;
            }
            case 12: {
                int2 = varbitclient_21800;
                break;
            }
            case 13: {
                int2 = varbitclient_21801;
                break;
            }
            case 14: {
                int2 = varbitclient_21802;
                break;
            }
            case 15: {
                int2 = varbitclient_21803;
                break;
            }
            case 16: {
                int2 = varbitclient_21804;
                break;
            }
            case 17: {
                int2 = varbitclient_21805;
                break;
            }
            case 18: {
                int2 = varbitclient_21806;
                break;
            }
            case 19: {
                int2 = varbitclient_21807;
                break;
            }
            case 20: {
                int2 = varbitclient_21808;
                break;
            }
            case 21: {
                int2 = varbitclient_21809;
                break;
            }
            case 22: {
                int2 = varbitclient_21810;
                break;
            }
            case 23: {
                int2 = varbitclient_21811;
                break;
            }
            case 24: {
                int2 = varbitclient_21812;
                break;
            }
            case 25: {
                int2 = varbitclient_21813;
                break;
            }
            case 26: {
                int2 = varbitclient_21814;
                break;
            }
            case 27: {
                int2 = varbitclient_21815;
                break;
            }
            case 28: {
                int2 = varbitclient_34113;
                break;
            }
            case 29: {
                int2 = varbitclient_35416;
                break;
            }
            default: {
                return -1;
            }
        };
        int2 = (int2 - 1);
    };
    return int2;
}