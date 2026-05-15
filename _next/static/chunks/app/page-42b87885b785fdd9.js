(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    1718: (e, t, s) => {
      "use strict";
      (s.r(t), s.d(t, { default: () => I }));
      var i = s(5155),
        a = s(2115),
        r = s(6896),
        l = s(5701),
        n = s(8575),
        c = s(760),
        o = s(6766),
        d = s(9911),
        x = s(748),
        u = s(2515);
      function m(e) {
        let { onUnlock: t } = e,
          [s, m] = (0, a.useState)(new Date()),
          [h, p] = (0, a.useState)(!1),
          [f, g] = (0, a.useState)(!1),
          [b, y] = (0, a.useState)(""),
          [j, w] = (0, a.useState)("Kinanthi"),
          [v, N] = (0, a.useState)("Kinanthi"),
          [k, S] = (0, a.useState)(0),
          C = (0, r.s)(),
          E = (0, l.z)(0, { stiffness: 300, damping: 30 }),
          z = (0, a.useRef)(null),
          [F, P] = (0, a.useState)(0),
          [T, M] = (0, a.useState)(!1);
        ((0, a.useEffect)(() => {
          let e = setInterval(() => {
            m(new Date());
          }, 1e3);
          return () => clearInterval(e);
        }, []),
          (0, a.useEffect)(() => {
            E.onChange((e) => {
              (e >= 1 && (g(!0), E.set(0)), P(10 * e));
            });
          }, [E]),
          (0, a.useEffect)(() => {
            f || y("");
          }, [f]),
          (0, a.useEffect)(() => {
            let e = () => {
              M(window.innerWidth < 768);
            };
            return (
              e(),
              window.addEventListener("resize", e),
              () => window.removeEventListener("resize", e)
            );
          }, []));
        let L = () => {
            f
              ? b &&
                (p(!0),
                setTimeout(() => {
                  t();
                }, 800))
              : (g(!0), P(10));
          },
          B = (e) => {
            (e.preventDefault(), L());
          },
          I = () => {
            {
              let e = window.innerWidth;
              return e <= 280
                ? "text-[3.5rem]"
                : e <= 360
                  ? "text-[4.2rem]"
                  : e <= 375
                    ? "text-[4.5rem]"
                    : e <= 390
                      ? "text-[4.8rem]"
                      : e <= 393
                        ? "text-[5rem]"
                        : e <= 414
                          ? "text-[5.2rem]"
                          : e <= 768
                            ? "text-[7rem]"
                            : e <= 820
                              ? "text-[7.5rem]"
                              : e <= 834
                                ? "text-[8rem]"
                                : "text-[9rem]";
            }
          };
        (0, a.useEffect)(() => {
          let e = () => {
            m(new Date());
          };
          return (
            window.addEventListener("resize", e),
            () => window.removeEventListener("resize", e)
          );
        }, []);
        let W = (e) =>
            e
              .toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: !1,
              })
              .replace(":", "."),
          D = (e) =>
            e.toLocaleDateString("id-ID", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: T ? void 0 : "numeric",
            });
        return (0, i.jsxs)("div", {
          ref: z,
          className: "absolute inset-0 overflow-hidden",
          onTouchStart: (e) => {
            f ||
              (S(e.touches[0].clientY),
              document.body.classList.add("touch-action-none"));
          },
          onTouchMove: (e) => {
            if (!f && k > 0) {
              let t = k - e.touches[0].clientY;
              if ((e.preventDefault(), t > 0)) {
                let e = Math.min(t / 100, 1);
                (E.set(e), C.set({ y: -(0.3 * t) }), P(10 * e));
              }
            }
          },
          onTouchEnd: () => {
            f ||
              (E.get() > 0.5
                ? (E.set(1), g(!0))
                : (E.set(0), C.start({ y: 0 }), P(0)),
              S(0),
              document.body.classList.remove("touch-action-none"));
          },
          onMouseDown: (e) => {
            f || S(e.clientY);
          },
          onMouseMove: (e) => {
            if (!f && 1 === e.buttons && k > 0) {
              let t = k - e.clientY;
              if (t > 0) {
                let e = Math.min(t / 100, 1);
                (E.set(e), C.set({ y: -(0.3 * t) }), P(10 * e));
              }
            }
          },
          onMouseUp: () => {
            f ||
              (E.get() > 0.5
                ? (E.set(1), g(!0))
                : (E.set(0), C.start({ y: 0 }), P(0)),
              S(0));
          },
          onClick: (e) => {
            e.target !== e.currentTarget || f || (g(!0), P(10));
          },
          children: [
            (0, i.jsx)(n.P.div, {
              className: "absolute inset-0 z-0",
              animate: {
                filter: "blur(".concat(F, "px)"),
                scale: f ? 1.03 : 1,
              },
              transition: { duration: 0.4, ease: "easeOut" },
              children: (0, i.jsx)("img", {
                src: "/images/wallpaper.jpg",
                alt: "Lock Screen Background",
                fill: !0,
                className: "object-cover",
                priority: !0,
                quality: 100,
                unoptimized:!0,
              }),
            }),
            (0, i.jsx)(n.P.div, {
              className: "absolute inset-0 bg-black z-10",
              animate: { opacity: f ? 0.5 : 0.2 },
              transition: { duration: 0.4 },
            }),
            (0, i.jsxs)(n.P.div, {
              className:
                "absolute inset-0 flex flex-col items-center justify-center z-20",
              animate: { opacity: +!h, y: h ? -50 : 0 },
              transition: { duration: 0.8 },
              children: [
                T
                  ? (0, i.jsxs)(n.P.div, {
                      className:
                        "absolute top-1/4 left-0 right-0 text-center z-20 xs:top-1/5",
                      animate: { opacity: +!f, y: f ? -30 : 0 },
                      transition: { duration: 0.3 },
                      children: [
                        (0, i.jsx)("h1", {
                          className:
                            "font-extralight mb-0 leading-none text-white tracking-tight ".concat(
                              I(),
                            ),
                          children: W(s),
                        }),
                        (0, i.jsx)("h2", {
                          className:
                            "text-xl font-light text-white mt-2 xs:text-lg",
                          children: D(s),
                        }),
                        (0, i.jsxs)(n.P.div, {
                          className:
                            "flex items-center justify-center space-x-5 mt-3",
                          animate: { opacity: +!f },
                          transition: { duration: 0.3 },
                          children: [
                            (0, i.jsx)(d.z5x, {
                              className: "text-white text-xl opacity-80",
                            }),
                            (0, i.jsx)(d.Gov, {
                              className: "text-white text-xl opacity-80",
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, i.jsxs)(n.P.div, {
                      className:
                        "absolute left-12 bottom-20 text-left z-20  lg:left-12 lg:bottom-24 xl:left-16 xl:bottom-28",
                      animate: { opacity: +!f, y: 50 * !!f },
                      transition: { duration: 0.3 },
                      children: [
                        (0, i.jsx)("h1", {
                          className:
                            "font-extralight mb-0 leading-none text-white tracking-tight ".concat(
                              I(),
                            ),
                          children: W(s),
                        }),
                        (0, i.jsx)("h2", {
                          className:
                            "text-2xl font-light text-white mt-1 lg:text-3xl xl:text-3xl",
                          children: D(s),
                        }),
                      ],
                    }),
                !T &&
                  (0, i.jsxs)(n.P.div, {
                    className:
                      "absolute right-4 bottom-4 flex items-center space-x-4 z-20 lg:right-5 lg:bottom-5",
                    animate: { opacity: +!f },
                    transition: { duration: 0.3 },
                    children: [
                      (0, i.jsx)(d.z5x, {
                        className: "text-white text-lg opacity-80",
                      }),
                      (0, i.jsx)(d.Gov, {
                        className: "text-white text-lg opacity-80",
                      }),
                    ],
                  }),
                !f &&
                  (0, i.jsxs)(n.P.div, {
                    className:
                      "absolute left-1/2 transform -translate-x-1/2 text-center flex flex-col items-center swipe-indicator z-20 \n                      ".concat(
                        T
                          ? "bottom-[20%] xs:bottom-[22%] sm:bottom-[20%] md:bottom-[18%]"
                          : "bottom-36",
                      ),
                    animate: E.get() > 0 ? { opacity: 1 - E.get() } : {},
                    children: [
                      (0, i.jsx)(d.Ucs, {
                        className: "text-white mb-2 ".concat(
                          T ? "text-2xl xs:text-xl" : "text-xl",
                        ),
                      }),
                      (0, i.jsx)("p", {
                        className: "text-white ".concat(
                          T ? "text-sm" : "text-xs",
                        ),
                        children: "Swipe up untuk login",
                      }),
                    ],
                  }),
                (0, i.jsx)(c.N, {
                  children:
                    f &&
                    (0, i.jsxs)(n.P.div, {
                      className:
                        "absolute inset-0 flex flex-col items-center justify-center z-30",
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      exit: { opacity: 0 },
                      transition: { duration: 0.3 },
                      children: [
                        (0, i.jsx)(n.P.button, {
                          onClick: () => {
                            (g(!1), P(0));
                          },
                          className:
                            "absolute text-white hover:bg-black hover:bg-opacity-30 rounded-full p-2 focus:outline-none\n                           ".concat(
                              T
                                ? "top-4 left-4"
                                : "top-4 left-4 lg:top-5 lg:left-5",
                            ),
                          initial: { opacity: 0, x: -20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { delay: 0.2, duration: 0.3 },
                          whileHover: { scale: 1.1 },
                          whileTap: { scale: 0.9 },
                          children: (0, i.jsx)(d._Jj, {
                            className: "".concat("text-xl"),
                          }),
                        }),
                        (0, i.jsx)("div", {
                          className:
                            "rounded-full bg-white bg-opacity-25 flex items-center justify-center mb-4 overflow-hidden\n                              ".concat(
                              T
                                ? "w-24 h-24 xs:w-20 xs:h-20"
                                : "w-24 h-24 lg:w-28 lg:h-28",
                            ),
                          children: (0, i.jsxs)("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            className: "".concat(
                              T
                                ? "w-16 h-16 xs:w-14 xs:h-14"
                                : "w-20 h-20 lg:w-24 lg:h-24",
                            ),
                            children: [
                              (0, i.jsx)("path", {
                                opacity: "0.8",
                                d: "M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z",
                                fill: "white",
                              }),
                              (0, i.jsx)("path", {
                                opacity: "0.8",
                                d: "M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z",
                                fill: "white",
                              }),
                            ],
                          }),
                        }),
                        (0, i.jsx)("h3", {
                          className:
                            "text-white font-extralight mb-7\n                              ".concat(
                              T
                                ? "text-2xl mb-6 xs:text-xl xs:mb-5"
                                : "text-2xl lg:mb-8",
                            ),
                          children: v,
                        }),
                        (0, i.jsx)("div", {
                          className:
                            "w-full mb-3 px-4\n                               ".concat(
                              T ? "max-w-[280px] xs:max-w-[240px]" : "max-w-xs",
                            ),
                          children: (0, i.jsx)("input", {
                            type: "text",
                            className:
                              "w-full px-3 py-2 bg-white text-black focus:outline-none text-base\n                              ".concat(
                                T ? "h-10" : "h-8",
                              ),
                            value: j,
                            readOnly: !0,
                          }),
                        }),
                        (0, i.jsxs)("div", {
                          className:
                            "w-full mb-6 relative px-4\n                              ".concat(
                              T
                                ? "max-w-[280px] xs:max-w-[240px] mb-5 xs:mb-4"
                                : "max-w-xs",
                            ),
                          children: [
                            (0, i.jsx)("input", {
                              type: "password",
                              className:
                                "w-full px-3 py-2 bg-black bg-opacity-60 border border-gray-500 text-white placeholder-gray-300 focus:outline-none text-base\n                             ".concat(
                                  T ? "h-10" : "h-8",
                                ),
                              placeholder: "Password",
                              value: b,
                              onChange: (e) => y(e.target.value),
                              autoFocus: !0,
                              onKeyDown: (e) => {
                                "Enter" === e.key && B(e);
                              },
                            }),
                            (0, i.jsx)("button", {
                              onClick: B,
                              className:
                                "absolute right-0 top-0 h-full w-10 flex items-center justify-center text-white hover:bg-black hover:bg-opacity-40 focus:outline-none mr-4",
                              children: (0, i.jsx)(u.a1M, {
                                className: "".concat(T ? "text-xl" : "text-lg"),
                              }),
                            }),
                          ],
                        }),
                        (0, i.jsx)("button", {
                          className:
                            "text-white opacity-80 hover:opacity-100 hover:underline focus:outline-none\n                          ".concat(
                              T ? "text-sm" : "text-xs",
                            ),
                          children: "Sign-in options",
                        }),
                        (0, i.jsxs)("div", {
                          className:
                            "fixed flex space-x-6\n                              ".concat(
                              T
                                ? "bottom-4 right-4 space-x-5"
                                : "bottom-5 right-5 space-x-6",
                            ),
                          children: [
                            (0, i.jsx)("button", {
                              className:
                                "text-white opacity-70 hover:opacity-100 focus:outline-none",
                              children: (0, i.jsx)(d.Wqt, {
                                className: "".concat(
                                  T ? "text-lg" : "text-base",
                                ),
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className:
                                "text-white opacity-70 hover:opacity-100 focus:outline-none",
                              children: (0, i.jsx)(x.Vt$, {
                                className: "".concat(T ? "text-xl" : "text-lg"),
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className:
                                "text-white opacity-70 hover:opacity-100 focus:outline-none",
                              children: (0, i.jsx)(x.$5v, {
                                className: "".concat(T ? "text-xl" : "text-lg"),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                }),
                !f &&
                  (0, i.jsx)(n.P.div, {
                    className:
                      "absolute left-0 right-0 text-center z-20 \n                      ".concat(
                        T
                          ? "bottom-[10%] xs:bottom-[12%] sm:bottom-[10%]"
                          : "bottom-10",
                      ),
                    animate: { opacity: E.get() > 0 ? 1 - E.get() : 1 },
                  }),
              ],
            }),
          ],
        });
      }
      var h = s(5305);
      function p(e) {
        let {
            onStartClick: t,
            onSearchClick: s,
            activeApps: r,
            onAppClick: l,
            spotifyPlaying: u,
            currentSongInfo: m,
          } = e,
          [p, f] = (0, a.useState)(new Date()),
          [g, b] = (0, a.useState)(!1),
          [y, j] = (0, a.useState)("250px");
        (0, a.useEffect)(() => {
          let e = setInterval(() => {
              f(new Date());
            }, 1e3),
            t = () => {
              let e = window.innerWidth;
              e <= 280
                ? (b(!0), j("28px"))
                : e <= 360
                  ? (b(!0), j("32px"))
                  : e <= 375
                    ? (b(!0), j("34px"))
                    : e <= 390 || e <= 393
                      ? (b(!0), j("36px"))
                      : e <= 414
                        ? (b(!0), j("38px"))
                        : e <= 768
                          ? (b(!1), j("180px"))
                          : (b(!1), j("250px"));
            };
          return (
            t(),
            window.addEventListener("resize", t),
            () => {
              (clearInterval(e), window.removeEventListener("resize", t));
            }
          );
        }, []);
        let w = (e) => {
            switch (e) {
              case "folder":
                return (0, i.jsx)(d.M1W, {
                  className:
                    "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-lg iphone-se:text-lg iphone-12-pro:text-xl iphone-xr:text-xl sm:text-2xl",
                });
              case "gallery":
                return (0, i.jsx)(d.dkL, {
                  className:
                    "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-lg iphone-se:text-lg iphone-12-pro:text-xl iphone-xr:text-xl sm:text-2xl",
                });
              case "message":
                return (0, i.jsx)(h.fe, {
                  className:
                    "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-lg iphone-se:text-lg iphone-12-pro:text-xl iphone-xr:text-xl sm:text-2xl",
                });
              case "settings":
                return (0, i.jsx)(x.hyW, {
                  className:
                    "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-lg iphone-se:text-lg iphone-12-pro:text-xl iphone-xr:text-xl sm:text-2xl",
                });
              case "paint":
                return (0, i.jsx)(d.IFh, {
                  className:
                    "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-lg iphone-se:text-lg iphone-12-pro:text-xl iphone-xr:text-xl sm:text-2xl",
                });
              case "spotify":
                return (0, i.jsx)("div", {
                  className:
                    "w-5 h-5 galaxy-fold:w-5 galaxy-fold:h-5 galaxy-s8:w-5 galaxy-s8:h-5 iphone-se:w-5 iphone-se:h-5 iphone-12-pro:w-6 iphone-12-pro:h-6 iphone-xr:w-6 iphone-xr:h-6 sm:w-7 sm:h-7 relative",
                  children: (0, i.jsx)("img", {
                    src: "/images/iconspotify.png",
                    alt: "Spotify",
                    width: 28,
                    height: 28,
                    className: "object-contain",
                    unoptimized:!0,
                  }),
                });
              default:
                return null;
            }
          },
          v = (e) => {
            switch (e) {
              case "folder":
                return "Files";
              case "gallery":
                return "Gallery";
              case "message":
                return "Message";
              case "settings":
                return "Settings";
              case "paint":
                return "Paint";
              case "spotify":
                if (u && m)
                  return "Spotify - ".concat(m.title, " - ").concat(m.artist);
                return "Spotify";
              default:
                return e;
            }
          },
          N = (e) => r.includes(e);
        return (0, i.jsxs)("div", {
          className: "win10-taskbar",
          children: [
            (0, i.jsx)("button", {
              onClick: t,
              className:
                "p-1 galaxy-fold:p-1 galaxy-s8:p-1 iphone-se:p-1.5 iphone-12-pro:p-1.5 iphone-xr:p-2 sm:p-2 mx-0.5 galaxy-fold:mx-0.5 galaxy-s8:mx-0.5 iphone-se:mx-0.5 iphone-12-pro:mx-1 iphone-xr:mx-1 sm:mx-1 hover:bg-white/15 active:bg-white/20 transition-colors duration-200 rounded h-full flex items-center",
              children: (0, i.jsx)(d.xuF, {
                className:
                  "text-white text-lg galaxy-fold:text-lg galaxy-s8:text-xl iphone-se:text-xl iphone-12-pro:text-2xl iphone-xr:text-2xl sm:text-3xl",
              }),
            }),
            (0, i.jsx)("div", {
              className: "flex items-center h-full px-1",
              children: (0, i.jsx)("div", {
                className:
                  "bg-white rounded-sm cursor-pointer flex items-center hover:bg-gray-100 transition-colors duration-200",
                onClick: s,
                style: { width: y, minWidth: y, height: "calc(100% - 8px)" },
                children: g
                  ? (0, i.jsx)("div", {
                      className:
                        "flex items-center justify-center w-full h-full",
                      children: (0, i.jsx)(d.KSO, {
                        className: "text-gray-600 text-sm",
                      }),
                    })
                  : (0, i.jsxs)("div", {
                      className: "flex items-center pl-3 pr-1 w-full h-full",
                      children: [
                        (0, i.jsx)(d.KSO, {
                          className: "text-gray-600 text-sm mr-2 flex-shrink-0",
                        }),
                        (0, i.jsx)("span", {
                          className:
                            "text-gray-600 text-xs sm:text-sm whitespace-nowrap overflow-hidden font-segoe",
                          children: "Type here to search",
                        }),
                      ],
                    }),
              }),
            }),
            r.length > 0 &&
              (0, i.jsx)("div", {
                className: "ml-2 mr-2 h-6 border-l border-white/20",
              }),
            (0, i.jsx)("div", {
              className: "flex-1 flex items-center",
              children: (0, i.jsx)(c.N, {
                children: r.map((e) =>
                  (0, i.jsx)(
                    n.P.button,
                    {
                      className: "taskbar-app-button relative mx-0.5 ".concat(
                        N(e) ? "taskbar-app-active" : "",
                      ),
                      onClick: () => l(e),
                      title: v(e),
                      initial: { opacity: 0, width: 0 },
                      animate: { opacity: 1, width: "auto" },
                      exit: { opacity: 0, width: 0 },
                      transition: { duration: 0.2 },
                      children: (0, i.jsxs)("div", {
                        className:
                          "flex items-center justify-center w-8 galaxy-fold:w-8 galaxy-s8:w-9 iphone-se:w-10 iphone-12-pro:w-11 iphone-xr:w-12 sm:w-14 h-full bg-white/5 rounded relative py-1.5 cursor-pointer",
                        children: [
                          w(e),
                          "spotify" === e &&
                            u &&
                            (0, i.jsx)("div", {
                              className:
                                "absolute top-0.5 right-0.5 galaxy-fold:top-0.5 galaxy-fold:right-0.5 galaxy-s8:top-0.5 galaxy-s8:right-0.5 iphone-se:top-0.5 iphone-se:right-0.5 iphone-12-pro:top-1 iphone-12-pro:right-1 iphone-xr:top-1 iphone-xr:right-1 w-1.5 h-1.5 galaxy-fold:w-1.5 galaxy-fold:h-1.5 galaxy-s8:w-1.5 galaxy-s8:h-1.5 iphone-se:w-1.5 iphone-se:h-1.5 iphone-12-pro:w-2 iphone-12-pro:h-2 iphone-xr:w-2 iphone-xr:h-2 bg-green-400 rounded-full animate-pulse",
                            }),
                        ],
                      }),
                    },
                    e,
                  ),
                ),
              }),
            }),
            (0, i.jsx)("div", {
              className:
                "text-white text-xs sm:text-sm flex items-center justify-center px-2 hover:bg-white/10 transition-colors duration-200 h-full cursor-pointer",
              children: (0, i.jsxs)("div", {
                className: "text-center",
                children: [
                  (0, i.jsx)("div", {
                    children: p.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: !1,
                    }),
                  }),
                  (0, i.jsx)("div", {
                    children: p.toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    }),
                  }),
                ],
              }),
            }),
          ],
        });
      }
      function f(e) {
        let { onAppClick: t, onPowerClick: s, username: a = "User" } = e,
          r = [
            {
              id: "message",
              name: "Message",
              icon: (0, i.jsx)(h.fe, { className: "text-2xl" }),
            },
            {
              id: "spotify",
              name: "Spotify",
              icon: (0, i.jsx)("div", {
                className: "h-6 w-6 relative flex items-center justify-center",
                children: (0, i.jsx)("img", {
                  src: "/images/iconspotify.png",
                  alt: "Spotify",
                  width: 24,
                  height: 24,
                  className: "object-contain",
                  unoptimized:!0,
                }),
              }),
            },
            {
              id: "gallery",
              name: "Photo Gallery",
              icon: (0, i.jsx)(d.dkL, { className: "text-2xl" }),
            },
            {
              id: "paint",
              name: "Paint",
              icon: (0, i.jsx)(d.IFh, { className: "text-2xl" }),
            },
            {
              id: "folder",
              name: "File Explorer",
              icon: (0, i.jsx)(d.M1W, { className: "text-2xl" }),
            },
            {
              id: "settings",
              name: "Settings",
              icon: (0, i.jsx)(x.hyW, { className: "text-2xl" }),
            },
          ];
        return (0, i.jsxs)(n.P.div, {
          className:
            "absolute left-0 bottom-[var(--taskbar-height)] w-full sm:w-96 bg-win10-start-menu text-white shadow-xl z-40 overflow-hidden rounded-t-lg flex flex-col max-h-[80vh]",
          initial: { y: 300, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: 300, opacity: 0 },
          transition: { duration: 0.2 },
          children: [
            (0, i.jsxs)("div", {
              className: "p-4 overflow-y-auto flex-1",
              children: [
                (0, i.jsxs)("div", {
                  className: "flex items-center mb-6 px-4",
                  children: [
                    (0, i.jsx)("div", {
                      className:
                        "rounded-full bg-win10-blue w-10 h-10 flex items-center justify-center mr-3",
                      children: (0, i.jsx)(d.x$1, { className: "text-white" }),
                    }),
                    (0, i.jsx)("div", {
                      children: (0, i.jsx)("p", {
                        className: "font-medium",
                        children: a,
                      }),
                    }),
                  ],
                }),
                (0, i.jsx)("div", {
                  className: "grid grid-cols-2 gap-2",
                  children: r.map((e) =>
                    (0, i.jsxs)(
                      "button",
                      {
                        className:
                          "flex items-center p-3 hover:bg-white/10 rounded",
                        onClick: () => t(e.id),
                        children: [
                          (0, i.jsx)("div", {
                            className: "mr-3 text-win10-blue",
                            children: e.icon,
                          }),
                          (0, i.jsx)("span", { children: e.name }),
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
            (0, i.jsx)("div", {
              className:
                "border-t border-gray-700 p-2 flex sticky bottom-0 bg-win10-start-menu mt-auto power-button-container",
              children: (0, i.jsxs)("button", {
                className:
                  "flex items-center p-2 hover:bg-white/10 rounded w-full power-button",
                onClick: s,
                style: { minHeight: "44px" },
                children: [
                  (0, i.jsx)(d.e9S, {
                    className: "text-white mr-2 flex-shrink-0",
                  }),
                  (0, i.jsx)("span", {
                    className: "flex-grow",
                    children: "Power",
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var g = s(9137),
        b = s.n(g),
        y = s(6242),
        j = s(8619),
        w = s(3588),
        v = s(5585);
      function N() {
        let [e, t] = (0, a.useState)(!1),
          [s, r] = (0, a.useState)(!0),
          [l, o] = (0, a.useState)(!1),
          [x, u] = (0, a.useState)(0),
          [m, p] = (0, a.useState)(0),
          [f, g] = (0, a.useState)([]),
          [y, j] = (0, a.useState)(0),
          [N, k] = (0, a.useState)(!1),
          [S, C] = (0, a.useState)(0),
          E = (0, a.useRef)(null),
          z = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
          C(window.innerHeight);
          let e = () => {
            C(window.innerHeight);
          };
          return (
            window.addEventListener("resize", e),
            () => window.removeEventListener("resize", e)
          );
        }, []);
        let F =
            "\n    Halo Kinanthi,\n    \n    Tadi kan udah yang manis-manis, sekarang waktunya realita ya. \n    \n    Jujur ya Kin, kalau melihat nama kamu yang artinya 'dituntun,' aku merasa ada kegagalan filosofis yang cukup besar di sini. Sepertinya kamu ini tipe orang yang sudah dituntun pakai GPS satelit NASA sekalipun tetap bakal nyasar ke jurang kehaluan.\n    \n    Kamu itu ibarat naskah kuno yang estetik kalau dilihat dari jauh, tapi pas didekati ternyata isinya cuma kumpulan revisi yang nggak kelar-kelar dan drama yang plotnya lebih rumit daripada drakor. Kamu sering banget sok puitis dengan dalih 'mengalir seperti air,' padahal kenyataannya kamu itu bukan lagi mengalir, Kin, kamu itu cuma genangan air yang nggak pindah-pindah karena terlalu mager buat menghadapi kenyataan.\n    \n    Ambisimu setinggi langit tapi usahamu sependek kabel charger KW yang kalau ditekuk sedikit langsung putus. Inginnya jadi pusat semesta, tapi mutusin mau makan di mana saja butuh waktu tiga hari tiga malam sampai orang di sekitarmu emosi duluan nungguin kepastianmu. Logika kamu itu ajaib, sering kali buffering di saat genting dan baru konek pas masalahnya sudah basi.\n    \n    Jadi tolong ya, di umur baru ini kurangi kadar halunya dan perbanyak sadar diri. Kamu itu bukan kepingan puzzle yang hilang, kamu itu cuma kepingan Lego yang nggak sengaja terinjak di tengah malam—nggak berguna, bikin kaget, dan sukses bikin orang sakit hati gara-gara tingkahmu yang merasa paling benar padahal kontribusinya cuma sebatas jadi beban yang estetik.\n    \n    Semangat terus ya jadi beban kesayangan peradaban!\n    \n    Dari aku yang paling sabar menghadapi kamu,\n    Naufal\n  "
            .trim()
            .split("\n");
        ((0, a.useEffect)(() => {
          if (z.current && !s) {
            let e = () => {
              if (z.current) {
                let e = z.current;
                e.scrollTop = e.scrollHeight;
              }
            };
            (e(),
              setTimeout(e, 10),
              setTimeout(e, 50),
              setTimeout(e, 100),
              setTimeout(e, 200));
          }
        }, [m, y, s, f]),
          (0, a.useEffect)(() => {
            if (!s && y < F.length) {
              let e = F[y];
              if (m < e.length) {
                let e = setTimeout(() => {
                  (p((e) => e + 1),
                    z.current &&
                      (z.current.scrollTop = z.current.scrollHeight));
                }, 30);
                return () => clearTimeout(e);
              }
              {
                let t = setTimeout(() => {
                  if ((g((t) => [...t, e]), j((e) => e + 1), p(0), z.current)) {
                    let e = () => {
                      z.current &&
                        (z.current.scrollTop = z.current.scrollHeight);
                    };
                    (e(), setTimeout(e, 50), setTimeout(e, 150));
                  }
                }, 100);
                return () => clearTimeout(t);
              }
            }
            if (!s && y === F.length && !N) {
              k(!0);
              let e = setTimeout(() => {
                (T(),
                  z.current && (z.current.scrollTop = z.current.scrollHeight));
              }, 1e3);
              return () => clearTimeout(e);
            }
          }, [s, y, m, F, N]));
        let P = () => {
            if (E.current) {
              let e = v.A.create(E.current);
              (e({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.5, x: 0.5 },
              }),
                setTimeout(() => {
                  (e({
                    particleCount: 50,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                  }),
                    e({
                      particleCount: 50,
                      angle: 120,
                      spread: 55,
                      origin: { x: 1 },
                    }));
                }, 250));
            }
          },
          T = () => {
            if ((t(!0), E.current)) {
              let e = v.A.create(E.current),
                t = Date.now() + 3e3,
                s = [
                  "#ff0000",
                  "#00ff00",
                  "#0000ff",
                  "#ffff00",
                  "#ff00ff",
                  "#00ffff",
                ];
              !(function i() {
                (e({
                  particleCount: 2,
                  angle: 60,
                  spread: 55,
                  origin: { x: 0 },
                  colors: s,
                }),
                  e({
                    particleCount: 2,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: s,
                  }),
                  Date.now() < t && requestAnimationFrame(i));
              })();
            }
          },
          M = () =>
            S < 600
              ? Math.min(350, 0.45 * S)
              : S < 800
                ? Math.min(350, 0.5 * S)
                : Math.min(350, 0.55 * S);
        return (0, i.jsxs)("div", {
          className:
            "jsx-d02316d8729d7e79 bg-gradient-to-br from-purple-50 to-blue-50 h-full flex flex-col",
          children: [
            (0, i.jsx)("div", {
              className:
                "jsx-d02316d8729d7e79 bg-gradient-to-r from-pink-500 to-purple-600 p-2 text-white shadow-md",
              children: (0, i.jsxs)("h2", {
                className:
                  "jsx-d02316d8729d7e79 text-base font-medium flex items-center",
                children: [
                  (0, i.jsx)(d.maD, { className: "mr-2" }),
                  " Message",
                ],
              }),
            }),
            (0, i.jsxs)("div", {
              className:
                "jsx-d02316d8729d7e79 flex-1 p-3 sm:p-6 flex flex-col items-center justify-center relative overflow-auto",
              children: [
                (0, i.jsx)("canvas", {
                  ref: E,
                  className:
                    "jsx-d02316d8729d7e79 absolute inset-0 pointer-events-none z-30",
                }),
                (0, i.jsx)(c.N, {
                  children: s
                    ? (0, i.jsx)("div", {
                        className:
                          "jsx-d02316d8729d7e79 perspective-1000 w-full max-w-md flex items-center justify-center",
                        children: (0, i.jsxs)(n.P.div, {
                          className:
                            "relative cursor-pointer w-64 h-48 mx-auto",
                          initial: { scale: 0.8, opacity: 0 },
                          animate: {
                            scale: 1,
                            opacity: 1,
                            y:
                              1 === x
                                ? [0, -5, 5, -5, 5, 0]
                                : x >= 2
                                  ? -20
                                  : [0, -10, 0],
                            rotate: 1 === x ? [0, -2, 2, -2, 2, 0] : 0,
                          },
                          transition: {
                            duration: 1 === x ? 0.5 : 0.3,
                            y:
                              0 === x
                                ? {
                                    repeat: 1 / 0,
                                    duration: 1.5,
                                    ease: "easeInOut",
                                  }
                                : { duration: 0.5 },
                          },
                          onClick: () => {
                            0 === x &&
                              (u(1),
                              setTimeout(() => {
                                (u(2),
                                  setTimeout(() => {
                                    (u(3),
                                      o(!0),
                                      P(),
                                      setTimeout(() => {
                                        r(!1);
                                      }, 1800));
                                  }, 800));
                              }, 600));
                          },
                          children: [
                            (0, i.jsx)(n.P.div, {
                              className:
                                "absolute inset-0 bg-gradient-to-br from-pink-400 to-red-500 rounded-lg shadow-xl overflow-hidden",
                              animate: { rotateX: 0 },
                              children: (0, i.jsx)("div", {
                                className:
                                  "jsx-d02316d8729d7e79 absolute inset-0 flex items-center justify-center",
                                children:
                                  x < 3
                                    ? (0, i.jsxs)(n.P.div, {
                                        className:
                                          "text-white text-center z-20",
                                        animate: {
                                          opacity: x >= 2 ? 0 : 1,
                                          scale: x >= 2 ? 0.8 : 1,
                                        },
                                        transition: { duration: 0.3 },
                                        children: [
                                          (0, i.jsx)(w.hmv, {
                                            className: "text-5xl mx-auto mb-2",
                                          }),
                                          (0, i.jsx)("p", {
                                            className:
                                              "jsx-d02316d8729d7e79 font-medium",
                                            children: "Klik untuk membuka",
                                          }),
                                        ],
                                      })
                                    : (0, i.jsxs)(n.P.div, {
                                        className:
                                          "text-white text-center z-20",
                                        initial: {
                                          opacity: 0,
                                          scale: 0.5,
                                          y: 20,
                                        },
                                        animate: { opacity: 1, scale: 1, y: 0 },
                                        transition: { duration: 0.5 },
                                        children: [
                                          (0, i.jsx)(w.P3, {
                                            className:
                                              "text-5xl mx-auto animate-bounce",
                                          }),
                                          (0, i.jsx)("p", {
                                            className:
                                              "jsx-d02316d8729d7e79 font-bold text-xl mt-2",
                                            children: "Surprise!",
                                          }),
                                        ],
                                      }),
                              }),
                            }),
                            (0, i.jsx)(n.P.div, {
                              className: "absolute inset-0 origin-top",
                              style: {
                                backgroundColor: "#f472b6",
                                clipPath: "polygon(0 0, 100% 0, 50% 50%)",
                              },
                              animate: {
                                rotateX: x >= 2 ? -180 : 0,
                                backgroundColor: x >= 2 ? "#db2777" : "#f472b6",
                              },
                              transition: { duration: 0.7, ease: "easeInOut" },
                            }),
                            (0, i.jsx)(n.P.div, {
                              className:
                                "absolute inset-0 bg-white opacity-0 rounded-lg",
                              animate: { opacity: [0, 0.2, 0] },
                              transition: {
                                duration: 1.5,
                                repeat: 1 / 0,
                                repeatDelay: 1,
                              },
                            }),
                            x >= 2 &&
                              (0, i.jsx)(n.P.div, {
                                className:
                                  "absolute inset-0 bg-yellow-400 rounded-lg z-10 mix-blend-overlay",
                                initial: { opacity: 0 },
                                animate: { opacity: [0, 0.7, 0] },
                                transition: {
                                  duration: 1.2,
                                  times: [0, 0.4, 1],
                                },
                              }),
                            x >= 2 &&
                              (0, i.jsx)(i.Fragment, {
                                children: [...Array(8)].map((e, t) => {
                                  let s = 120 * Math.random() - 60,
                                    a = 80 * Math.random() - 40,
                                    r = 0.5 * Math.random(),
                                    l = 6 * Math.random() + 4;
                                  return (0, i.jsx)(
                                    n.P.div,
                                    {
                                      className:
                                        "absolute w-2 h-2 bg-yellow-300 rounded-full z-20",
                                      style: {
                                        top: "50%",
                                        left: "50%",
                                        width: l,
                                        height: l,
                                      },
                                      initial: { x: 0, y: 0, opacity: 0 },
                                      animate: {
                                        x: s,
                                        y: a,
                                        opacity: [0, 1, 0],
                                        scale: [0, 1.5, 0],
                                      },
                                      transition: {
                                        duration: 1.2,
                                        delay: r,
                                        ease: "easeOut",
                                      },
                                    },
                                    t,
                                  );
                                }),
                              }),
                          ],
                        }),
                      })
                    : (0, i.jsxs)(n.P.div, {
                        className:
                          "bg-white rounded-lg shadow-xl p-4 sm:p-6 relative overflow-hidden ".concat(
                            S < 600
                              ? "max-w-xs"
                              : S < 800
                                ? "max-w-sm"
                                : "max-w-md",
                          ),
                        initial: { scale: 0.8, opacity: 0 },
                        animate: { scale: 1, opacity: 1 },
                        transition: { duration: 0.5 },
                        style: { maxHeight: 0.85 * S },
                        children: [
                          (0, i.jsx)("div", {
                            className:
                              "jsx-d02316d8729d7e79 absolute -top-10 -left-10 w-40 h-40 bg-pink-100 rounded-full opacity-50",
                          }),
                          (0, i.jsx)("div", {
                            className:
                              "jsx-d02316d8729d7e79 absolute -bottom-10 -right-10 w-40 h-40 bg-blue-100 rounded-full opacity-50",
                          }),
                          (0, i.jsxs)("div", {
                            className: "jsx-d02316d8729d7e79 relative",
                            children: [
                              (0, i.jsxs)("div", {
                                className:
                                  "jsx-d02316d8729d7e79 flex justify-between items-center mb-2",
                                children: [
                                  (0, i.jsx)(n.P.div, {
                                    animate: {
                                      rotate: [0, 10, 0, -10, 0],
                                      scale: [1, 1.1, 1, 1.1, 1],
                                    },
                                    transition: {
                                      duration: 5,
                                      repeat: 1 / 0,
                                      repeatType: "reverse",
                                    },
                                    children: (0, i.jsxs)("div", {
                                      className:
                                        "jsx-d02316d8729d7e79 relative",
                                      children: [
                                        (0, i.jsx)(d.V4G, {
                                          className:
                                            "text-4xl sm:text-5xl text-pink-500",
                                        }),
                                        (0, i.jsx)(n.P.div, {
                                          className: "absolute -top-2 -right-2",
                                          animate: {
                                            scale: [1, 1.2, 1],
                                            opacity: [1, 0.8, 1],
                                          },
                                          transition: {
                                            duration: 2,
                                            repeat: 1 / 0,
                                          },
                                          children: (0, i.jsx)(h.r6b, {
                                            className:
                                              "text-xl text-yellow-500",
                                          }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  !N &&
                                    (0, i.jsxs)(n.P.button, {
                                      className:
                                        "flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full text-sm shadow-md hover:shadow-lg transition-all duration-300",
                                      whileHover: { scale: 1.05 },
                                      whileTap: { scale: 0.95 },
                                      onClick: () => {
                                        (g(F),
                                          j(F.length),
                                          k(!0),
                                          setTimeout(() => {
                                            if ((T(), z.current)) {
                                              let e = () => {
                                                z.current &&
                                                  (z.current.scrollTop =
                                                    z.current.scrollHeight);
                                              };
                                              (e(),
                                                setTimeout(e, 100),
                                                setTimeout(e, 300));
                                            }
                                          }, 300));
                                      },
                                      children: [
                                        (0, i.jsx)(d.LxX, { size: 12 }),
                                        (0, i.jsx)("span", {
                                          className: "jsx-d02316d8729d7e79",
                                          children: "Skip",
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              (0, i.jsxs)("div", {
                                className: "jsx-d02316d8729d7e79 text-center",
                                children: [
                                  (0, i.jsx)("div", {
                                    className:
                                      "jsx-d02316d8729d7e79 bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text mb-2",
                                    children: (0, i.jsxs)("h2", {
                                      className:
                                        "jsx-d02316d8729d7e79 text-xl sm:text-2xl font-bold",
                                      children: [
                                        (0, i.jsx)("span", {
                                          className:
                                            "jsx-d02316d8729d7e79 text-yellow-400 drop-shadow-md",
                                          children: "✨",
                                        }),
                                        " Happy Birthday! ",
                                        (0, i.jsx)("span", {
                                          className:
                                            "jsx-d02316d8729d7e79 text-yellow-400 drop-shadow-md",
                                          children: "✨",
                                        }),
                                      ],
                                    }),
                                  }),
                                  (() => {
                                    let e = M();
                                    return (0, i.jsx)("div", {
                                      ref: z,
                                      className:
                                        "text-base sm:text-lg text-gray-800 font-medium relative overflow-y-auto pr-2 custom-scrollbar",
                                      style: {
                                        height: "".concat(e, "px"),
                                        maxHeight: "".concat(e, "px"),
                                        overflowY: "auto",
                                        paddingBottom: "24px",
                                      },
                                      children: (0, i.jsxs)("div", {
                                        className:
                                          "prose prose-base sm:prose-lg max-w-none text-left px-1",
                                        children: [
                                          f.map((e, t) =>
                                            (0, i.jsx)(
                                              n.P.p,
                                              {
                                                className: ""
                                                  .concat(
                                                    "" === e.trim()
                                                      ? "my-2"
                                                      : "my-1",
                                                    " text-gray-800 ",
                                                  )
                                                  .concat(
                                                    e.includes("✨") ||
                                                      e.includes(
                                                        "\uD83C\uDF1F",
                                                      ) ||
                                                      e.includes(
                                                        "\uD83C\uDF08",
                                                      ) ||
                                                      e.includes(
                                                        "\uD83D\uDCAA",
                                                      ) ||
                                                      e.includes("\uD83D\uDC96")
                                                      ? ""
                                                      : "text-justify",
                                                  ),
                                                initial: { opacity: 0 },
                                                animate: { opacity: 1 },
                                                transition: { duration: 0.3 },
                                                children: e,
                                              },
                                              "complete-".concat(t),
                                            ),
                                          ),
                                          y < F.length &&
                                            (0, i.jsxs)(n.P.p, {
                                              className: ""
                                                .concat(
                                                  "" === F[y].trim()
                                                    ? "my-2"
                                                    : "my-1",
                                                  " text-gray-800 ",
                                                )
                                                .concat(
                                                  F[y].includes("✨") ||
                                                    F[y].includes(
                                                      "\uD83C\uDF1F",
                                                    ) ||
                                                    F[y].includes(
                                                      "\uD83C\uDF08",
                                                    ) ||
                                                    F[y].includes(
                                                      "\uD83D\uDCAA",
                                                    ) ||
                                                    F[y].includes(
                                                      "\uD83D\uDC96",
                                                    )
                                                    ? ""
                                                    : "text-justify",
                                                ),
                                              children: [
                                                F[y].substring(0, m),
                                                (0, i.jsx)("span", {
                                                  className:
                                                    "inline-block w-1 h-4 bg-pink-500 ml-1 animate-pulse",
                                                }),
                                              ],
                                            }),
                                          (0, i.jsx)("div", {
                                            className: "h-8",
                                          }),
                                        ],
                                      }),
                                    });
                                  })(),
                                  e &&
                                    (0, i.jsx)(n.P.div, {
                                      className: "absolute -top-2 -right-2",
                                      initial: { opacity: 0, scale: 0 },
                                      animate: { opacity: 1, scale: 1 },
                                      transition: { delay: 0.5 },
                                      children: (0, i.jsx)(h.Ssx, {
                                        className: "text-2xl text-yellow-500",
                                      }),
                                    }),
                                ],
                              }),
                              (0, i.jsxs)("div", {
                                className: "flex justify-center space-x-4 mt-3",
                                children: [
                                  (0, i.jsx)(n.P.div, {
                                    whileHover: { scale: 1.2, rotate: 10 },
                                    className: "text-red-500",
                                    children: (0, i.jsx)(d.Mbv, {
                                      className: "text-2xl",
                                    }),
                                  }),
                                  (0, i.jsx)(n.P.div, {
                                    whileHover: { scale: 1.2, rotate: -10 },
                                    className: "text-pink-500",
                                    children: (0, i.jsx)(w.JQW, {
                                      className: "text-2xl",
                                    }),
                                  }),
                                ],
                              }),
                              N &&
                                e &&
                                (0, i.jsx)(n.P.div, {
                                  className:
                                    "mt-4 flex flex-col items-center gap-4",
                                  children: (0, i.jsx)(n.P.button, {
                                    className:
                                      "bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 w-full text-sm sm:text-base",
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.5 },
                                    onClick: T,
                                    children: "Celebrate!",
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                }),
              ],
            }),
            (0, i.jsx)(b(), {
              id: "d02316d8729d7e79",
              children:
                ".perspective-1000{-webkit-perspective:1e3px;-moz-perspective:1e3px;perspective:1e3px}.open-envelope{-webkit-transform-origin:bottom center;-moz-transform-origin:bottom center;-ms-transform-origin:bottom center;-o-transform-origin:bottom center;transform-origin:bottom center}.custom-scrollbar::-webkit-scrollbar{width:8px}.custom-scrollbar::-webkit-scrollbar-track{background:rgba(243,244,246,.5);-webkit-border-radius:10px;-moz-border-radius:10px;border-radius:10px}.custom-scrollbar::-webkit-scrollbar-thumb{background:rgba(219,39,119,.7);-webkit-border-radius:10px;-moz-border-radius:10px;border-radius:10px}.custom-scrollbar::-webkit-scrollbar-thumb:hover{background:rgba(219,39,119,1)}.text-yellow-400.drop-shadow-md{-webkit-filter:drop-shadow(0 1px 2px rgba(0,0,0,.3));filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))}",
            }),
          ],
        });
      }
      function k(e) {
        let { initialMediaType: t, initialMediaName: s } = e,
          [r, l] = (0, a.useState)(t || "image"),
          [x, u] = (0, a.useState)(0),
          [m, h] = (0, a.useState)(!1),
          [p, f] = (0, a.useState)(!1),
          [g, b] = (0, a.useState)(!0),
          [y, j] = (0, a.useState)(!1),
          w = (0, a.useRef)(null),
          v = (0, a.useRef)(null),
          N = (0, a.useRef)(null),
          k = (0, a.useRef)([]),
          S = [
            {
              id: 1,
              src: "/images/gallery/foto1.jpg",
              alt: "Birthday Photo 1",
              type: "image",
              name: "foto1.jpg",
            },
            {
              id: 2,
              src: "/images/gallery/foto2.jpg",
              alt: "Birthday Photo 2",
              type: "image",
              name: "foto2.jpg",
            },
            {
              id: 3,
              src: "/images/gallery/foto3.jpg",
              alt: "Birthday Photo 3",
              type: "image",
              name: "foto3.jpg",
            },
            {
              id: 4,
              src: "/images/gallery/foto4.jpg",
              alt: "Birthday Photo 4",
              type: "image",
              name: "foto4.jpg",
            },
            {
              id: 5,
              src: "/images/gallery/foto5.jpg",
              alt: "Birthday Photo 5",
              type: "image",
              name: "foto5.jpg",
            },
            {
              id: 6,
              src: "/images/gallery/video.mp4",
              alt: "Birthday Video",
              type: "video",
              name: "video.mp4",
            },
          ];
        ((0, a.useEffect)(() => {
          k.current = Array(S.length).fill(null);
        }, []),
          (0, a.useEffect)(() => {
            if (s) {
              let e = S.findIndex((e) => e.name === s);
              -1 !== e && (u(e), "video" === S[e].type && j(!1));
            }
            b(!1);
          }, [s]),
          (0, a.useEffect)(() => {
            if ((b(!0), "video" === S[x].type && w.current)) {
              let e = () => b(!1),
                t = () => b(!1);
              return (
                w.current.addEventListener("loadeddata", e),
                w.current.addEventListener("playing", t),
                () => {
                  w.current &&
                    (w.current.removeEventListener("loadeddata", e),
                    w.current.removeEventListener("playing", t));
                }
              );
            }
          }, [x]),
          (0, a.useEffect)(() => {
            if (!m && N.current) {
              let e = N.current,
                t = k.current[x];
              if (t) {
                let s = e.clientWidth,
                  i = t.clientWidth,
                  a = t.offsetLeft - s / 2 + i / 2;
                setTimeout(() => {
                  e.scrollTo({ left: a, behavior: "smooth" });
                }, 50);
              }
            }
          }, [x, m]),
          (0, a.useEffect)(() => {
            if (!m && N.current) {
              let e = setTimeout(() => {
                let e = N.current,
                  t = k.current[x];
                if (e && t) {
                  let s = e.clientWidth,
                    i = t.clientWidth,
                    a = t.offsetLeft - s / 2 + i / 2;
                  e.scrollTo({ left: a, behavior: "auto" });
                }
              }, 100);
              return () => clearTimeout(e);
            }
          }, [m, x]),
          (0, a.useEffect)(() => {
            let e = () => {
              let e = !!document.fullscreenElement;
              (h(e),
                !e &&
                  w.current &&
                  "video" === S[x].type &&
                  (j(!0),
                  p &&
                    setTimeout(() => {
                      (w.current && !w.current.paused) ||
                        (w.current &&
                          w.current
                            .play()
                            .catch((e) =>
                              console.error(
                                "Couldn't resume video after exiting fullscreen:",
                                e,
                              ),
                            ));
                    }, 100)));
            };
            return (
              document.addEventListener("fullscreenchange", e),
              () => {
                document.removeEventListener("fullscreenchange", e);
              }
            );
          }, [x, p, S]),
          (0, a.useEffect)(() => {
            let e = async () => {
              try {
                v.current &&
                  (v.current.requestFullscreen
                    ? await v.current.requestFullscreen()
                    : v.current.webkitRequestFullscreen
                      ? await v.current.webkitRequestFullscreen()
                      : v.current.msRequestFullscreen &&
                        (await v.current.msRequestFullscreen()),
                  j(!0),
                  w.current &&
                    setTimeout(() => {
                      var e;
                      null == (e = w.current) ||
                        e
                          .play()
                          .then(() => f(!0))
                          .catch((e) =>
                            console.error("Error auto-playing video:", e),
                          );
                    }, 300));
              } catch (e) {
                console.error("Error entering fullscreen:", e);
              }
            };
            if ("video" === S[x].type && !m && !y) {
              let t = setTimeout(() => {
                e();
              }, 500);
              return () => clearTimeout(t);
            }
          }, [x, m, y, S]));
        let C = async () => {
            try {
              (document.exitFullscreen
                ? await document.exitFullscreen()
                : document.webkitExitFullscreen
                  ? await document.webkitExitFullscreen()
                  : document.msExitFullscreen &&
                    (await document.msExitFullscreen()),
                setTimeout(() => {
                  p &&
                    w.current &&
                    w.current
                      .play()
                      .catch((e) =>
                        console.error(
                          "Error resuming video after fullscreen:",
                          e,
                        ),
                      );
                }, 200));
            } catch (e) {
              console.error("Error exiting fullscreen:", e);
            }
          },
          E = async () => {
            try {
              m
                ? await C()
                : v.current &&
                  (v.current.requestFullscreen
                    ? await v.current.requestFullscreen()
                    : v.current.webkitRequestFullscreen
                      ? await v.current.webkitRequestFullscreen()
                      : v.current.msRequestFullscreen &&
                        (await v.current.msRequestFullscreen()));
            } catch (e) {
              console.error("Error toggling fullscreen:", e);
            }
          },
          z = () => {
            u(
              (e) => (
                p && "video" === S[e].type && f(!1),
                e === S.length - 1 ? 0 : e + 1
              ),
            );
          },
          F = () => {
            u(
              (e) => (
                p && "video" === S[e].type && f(!1),
                0 === e ? S.length - 1 : e - 1
              ),
            );
          },
          P = () => {
            "video" === S[x].type &&
              w.current &&
              (p
                ? w.current.pause()
                : (b(!1),
                  w.current
                    .play()
                    .then(() => {
                      (f(!0), b(!1));
                    })
                    .catch((e) => {
                      (console.error("Couldn't play video:", e), b(!1));
                    })),
              f(!p));
          };
        return (
          (0, a.useEffect)(() => {
            let e = () => {
              if (!m && N.current) {
                let e = N.current,
                  t = k.current[x];
                if (t) {
                  let s = e.clientWidth,
                    i = t.clientWidth,
                    a = t.offsetLeft - s / 2 + i / 2;
                  e.scrollTo({ left: a, behavior: "auto" });
                }
              }
            };
            return (
              window.addEventListener("resize", e),
              () => {
                window.removeEventListener("resize", e);
              }
            );
          }, [x, m]),
          (0, a.useEffect)(() => {
            if ("video" === S[x].type && w.current) {
              let e = () => {
                (b(!1), console.error("Video failed to load"));
              };
              return (
                w.current.addEventListener("error", e),
                () => {
                  w.current && w.current.removeEventListener("error", e);
                }
              );
            }
          }, [x, S]),
          (0, i.jsxs)("div", {
            className: "bg-gray-100 h-full flex flex-col overflow-hidden",
            tabIndex: 0,
            onKeyDown: (e) => {
              "ArrowRight" === e.key
                ? z()
                : "ArrowLeft" === e.key
                  ? F()
                  : "Escape" === e.key && m
                    ? C()
                    : "f" === e.key || "F" === e.key || "Enter" === e.key
                      ? (E(), e.preventDefault())
                      : " " === e.key &&
                        "video" === S[x].type &&
                        (P(), e.preventDefault());
            },
            ref: v,
            children: [
              (0, i.jsx)("div", {
                className: "bg-win10-blue p-3 text-white flex-shrink-0",
                children: (0, i.jsx)("h2", {
                  className: "text-lg font-medium",
                  children: "Photo Gallery",
                }),
              }),
              (0, i.jsxs)("div", {
                className: "flex-1 ".concat(
                  m ? "p-0" : "p-4",
                  " flex flex-col overflow-hidden",
                ),
                children: [
                  (0, i.jsxs)("div", {
                    className:
                      "relative flex-1 flex items-center justify-center bg-black ".concat(
                        m ? "h-screen" : "h-[calc(100%-6.5rem)]",
                        " overflow-hidden",
                      ),
                    children: [
                      (0, i.jsx)(c.N, {
                        mode: "wait",
                        children: (0, i.jsx)(
                          n.P.div,
                          {
                            initial: { opacity: 0, x: 100 },
                            animate: { opacity: 1, x: 0 },
                            exit: { opacity: 0, x: -100 },
                            transition: { duration: 0.3 },
                            className:
                              "relative w-full h-full flex items-center justify-center",
                            children: (0, i.jsx)("div", {
                              className: "relative ".concat(
                                m
                                  ? "w-screen h-screen flex items-center justify-center"
                                  : "w-full h-full flex items-center justify-center",
                              ),
                              children: ((e, t, s) => {
                                if ("image" === e.type)
                                  return (0, i.jsxs)("div", {
                                    className:
                                      "relative w-full h-full flex items-center justify-center",
                                    children: [
                                      g &&
                                        (0, i.jsx)("div", {
                                          className:
                                            "absolute inset-0 flex items-center justify-center",
                                          children: (0, i.jsx)(d.hW, {
                                            className:
                                              "text-white text-4xl animate-spin",
                                          }),
                                        }),
                                      (0, i.jsx)("img", {
                                        src: e.src,
                                        alt: e.alt,
                                        width: t,
                                        height: s,
                                        className: "".concat(
                                          m
                                            ? "max-h-screen max-w-screen"
                                            : "max-h-full max-w-full h-auto",
                                          " object-contain",
                                        ),
                                        quality: 90,
                                        priority: 0 === x,
                                        unoptimized: !0,
                                        onLoad: () => b(!1),
                                        style: { objectFit: "contain" },
                                      }),
                                    ],
                                  });
                                if ("video" === e.type) {
                                  let a =
                                    g &&
                                    !p &&
                                    !(w.current && !w.current.paused);
                                  return (0, i.jsxs)("div", {
                                    className:
                                      "relative w-full h-full flex items-center justify-center",
                                    children: [
                                      a &&
                                        (0, i.jsx)("div", {
                                          className:
                                            "absolute inset-0 flex items-center justify-center z-10",
                                          children: (0, i.jsx)(d.hW, {
                                            className:
                                              "text-white text-4xl animate-spin",
                                          }),
                                        }),
                                      (0, i.jsx)("video", {
                                        ref: w,
                                        src: e.src,
                                        className: "".concat(
                                          m
                                            ? "max-h-screen max-w-screen"
                                            : "max-h-full max-w-full",
                                          " object-contain",
                                        ),
                                        width: t,
                                        height: s,
                                        onPlay: () => {
                                          (f(!0), b(!1));
                                        },
                                        onPlaying: () => b(!1),
                                        onCanPlay: () => b(!1),
                                        onPause: () => f(!1),
                                        onEnded: () => {
                                          (f(!1),
                                            m &&
                                              setTimeout(() => {
                                                C();
                                              }, 1e3));
                                        },
                                        controls: m,
                                        loop: !1,
                                        playsInline: !0,
                                        style: { objectFit: "contain" },
                                        onLoadedData: () => b(!1),
                                        onTimeUpdate: () => {
                                          g && b(!1);
                                        },
                                      }),
                                      !m &&
                                        !p &&
                                        (0, i.jsx)("button", {
                                          className:
                                            "absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors",
                                          onClick: P,
                                          "aria-label": "Play video",
                                          children: (0, i.jsx)(d.gSK, {
                                            className: "text-white text-4xl",
                                          }),
                                        }),
                                      !m &&
                                        p &&
                                        (0, i.jsx)("div", {
                                          className:
                                            "absolute inset-0 flex items-center justify-center",
                                          children: (0, i.jsxs)("div", {
                                            className:
                                              "absolute top-0 right-0 left-0 p-2 bg-gradient-to-b from-black/50 to-transparent flex justify-between items-center",
                                            children: [
                                              (0, i.jsx)("div", {
                                                className:
                                                  "text-white text-sm font-medium",
                                                children: "Now Playing",
                                              }),
                                              (0, i.jsx)("button", {
                                                className:
                                                  "bg-black/50 text-white p-2 rounded-full hover:bg-black/70 focus:outline-none",
                                                onClick: P,
                                                "aria-label": "Pause video",
                                                children: (0, i.jsx)(d.kwt, {}),
                                              }),
                                            ],
                                          }),
                                        }),
                                    ],
                                  });
                                }
                                return null;
                              })(S[x], m ? 1920 : 600, m ? 1080 : 400),
                            }),
                          },
                          x,
                        ),
                      }),
                      (0, i.jsx)("button", {
                        className:
                          "absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white ".concat(
                            m ? "p-4" : "p-2",
                            " rounded-full hover:bg-black/70 focus:outline-none",
                          ),
                        onClick: F,
                        "aria-label": "Previous media",
                        children: (0, i.jsx)(d._Jj, {
                          className: m ? "text-xl" : "",
                        }),
                      }),
                      (0, i.jsx)("button", {
                        className:
                          "absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white ".concat(
                            m ? "p-4" : "p-2",
                            " rounded-full hover:bg-black/70 focus:outline-none",
                          ),
                        onClick: z,
                        "aria-label": "Next media",
                        children: (0, i.jsx)(d.X6T, {
                          className: m ? "text-xl" : "",
                        }),
                      }),
                      (0, i.jsx)("button", {
                        className:
                          "absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 focus:outline-none",
                        onClick: E,
                        "aria-label": "Toggle fullscreen",
                        title: m ? "Exit Fullscreen (F)" : "Fullscreen (F)",
                        children: m
                          ? (0, i.jsx)(d.Wsx, {})
                          : (0, i.jsx)(d._AH, {}),
                      }),
                      (0, i.jsxs)("div", {
                        className:
                          "absolute bottom-2 left-2 bg-black/50 text-white px-3 py-1 rounded-md text-sm",
                        children: [x + 1, " / ", S.length],
                      }),
                    ],
                  }),
                  !m &&
                    (0, i.jsx)("div", {
                      className:
                        "h-24 mt-2 flex items-center gap-2 overflow-x-auto p-2 bg-gray-800 flex-shrink-0",
                      ref: N,
                      children: S.map((e, t) =>
                        (0, i.jsx)(
                          n.P.div,
                          {
                            className:
                              "h-20 w-20 flex-shrink-0 cursor-pointer border-2 ".concat(
                                x === t
                                  ? "border-win10-blue"
                                  : "border-transparent",
                              ),
                            onClick: () => {
                              (u(t), p && "video" === S[x].type && f(!1));
                            },
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            children: (0, i.jsx)("div", {
                              ref: (e) => {
                                e && (k.current[t] = e);
                              },
                              className: "w-full h-full",
                              children:
                                "image" === e.type
                                  ? (0, i.jsx)("img", {
                                      src: e.src,
                                      alt: e.alt,
                                      width: 80,
                                      height: 80,
                                      className: "object-cover w-full h-full",
                                      unoptimized: !0,
                                    })
                                  : (0, i.jsxs)("div", {
                                      className:
                                        "relative w-full h-full bg-black",
                                      children: [
                                        (0, i.jsx)("video", {
                                          src: e.src,
                                          className:
                                            "w-full h-full object-cover",
                                        }),
                                        (0, i.jsx)("div", {
                                          className:
                                            "absolute inset-0 flex items-center justify-center bg-black/50",
                                          children: (0, i.jsx)(d.gSK, {
                                            className: "text-white text-lg",
                                          }),
                                        }),
                                      ],
                                    }),
                            }),
                          },
                          e.id,
                        ),
                      ),
                    }),
                ],
              }),
            ],
          })
        );
      }
      let S = [
        {
          id: "folder-1",
          name: "Birthday Memories",
          type: "folder",
          modified: "31/05/2025",
          children: [
            {
              id: "file-1",
              name: "Kinanthi Anjg - Naufal, S.AI.mp3",
              type: "music",
              size: "3.2 MB",
              modified: "15/05/2025",
              originalName: "lagu1.mp3",
            },
            {
              id: "file-2",
              name: "PH - Naufal, S.AI.mp3",
              type: "music",
              size: "7.5 MB",
              modified: "15/05/2025",
              originalName: "lagu2.mp3",
            },
            {
              id: "file-3",
              name: "Dia - Maliq & D'Essentials.mp3",
              type: "music",
              size: "6.1 MB",
              modified: "15/05/2025",
              originalName: "lagu3.mp3",
            },
            {
              id: "file-4",
              name: "Menghujam Jantungku - Tompi.mp3",
              type: "music",
              size: "5.8 MB",
              modified: "15/05/2025",
              originalName: "lagu4.mp3",
            },
            {
              id: "file-5",
              name: "Tunggu Apa Lagi - Nyoman Paul.mp3",
              type: "music",
              size: "5.0 MB",
              modified: "15/05/2025",
              originalName: "lagu5.mp3",
            },
          ],
        },
        {
          id: "folder-2",
          name: "Birthday Photos",
          type: "folder",
          modified: "31/05/2025",
          children: [
            {
              id: "file-6",
              name: "foto1.jpg",
              type: "image",
              size: "2.4 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-7",
              name: "foto2.jpg",
              type: "image",
              size: "1.8 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-8",
              name: "foto3.jpg",
              type: "image",
              size: "2.1 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-9",
              name: "foto4.jpg",
              type: "image",
              size: "2.2 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-10",
              name: "foto5.jpg",
              type: "image",
              size: "1.9 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-11",
              name: "video.mp4",
              type: "video",
              size: "45 MB",
              modified: "31/05/2025",
            },
          ],
        },
        {
          id: "folder-3",
          name: "Birthday Wishes",
          type: "folder",
          modified: "31/05/2025",
          children: [
            {
              id: "file-12",
              name: "Birthday_Card.pdf",
              type: "file",
              size: "1.2 MB",
              modified: "31/05/2025",
            },
            {
              id: "file-13",
              name: "Wishes.txt",
              type: "file",
              size: "4 KB",
              modified: "31/05/2025",
            },
          ],
        },
      ];
      function C(e) {
        let { onOpenApp: t } = e,
          [s, r] = (0, a.useState)(S),
          [l, n] = (0, a.useState)(null),
          [c, o] = (0, a.useState)(["This PC", "Documents", "Birthday"]),
          [x, u] = (0, a.useState)(["folder-1"]),
          [m, h] = (0, a.useState)(!1);
        (0, a.useEffect)(() => {
          let e = () => {
            h(window.innerWidth < 640);
          };
          return (
            e(),
            window.addEventListener("resize", e),
            () => {
              window.removeEventListener("resize", e);
            }
          );
        }, []);
        let p = (e) => {
            x.includes(e) ? u(x.filter((t) => t !== e)) : u([...x, e]);
          },
          f = (e) => {
            switch (e) {
              case "folder":
                return (0, i.jsx)(d.M1W, { className: "text-yellow-500" });
              case "file":
              default:
                return (0, i.jsx)(d.Gp9, { className: "text-gray-500" });
              case "image":
                return (0, i.jsx)(d.dkL, { className: "text-blue-500" });
              case "music":
                return (0, i.jsx)(d.BHn, { className: "text-green-500" });
              case "video":
                return (0, i.jsx)(d.HiP, { className: "text-red-500" });
            }
          },
          g = (e) => {
            if (e.endsWith(".mp3")) {
              if (e.startsWith("Curi - Curi"))
                return { title: "Curi - Curi", artist: "Hivi!" };
              let t = e.lastIndexOf(" - ");
              if (t > 0)
                return {
                  title: e.substring(0, t),
                  artist: e.substring(t + 3).replace(".mp3", ""),
                };
            }
            return { title: e, artist: "" };
          },
          b = (e) => {
            if (t) {
              if ("folder" === e.type) p(e.id);
              else if ("image" === e.type || "video" === e.type)
                t("gallery", e.type, e.name);
              else if ("music" === e.type) {
                let s = e.originalName || e.name;
                t("spotify", e.type, s);
              }
            }
          },
          y = function (e) {
            let t =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : 0,
              s = x.includes(e.id),
              a = e.children && e.children.length > 0,
              r = "music" === e.type,
              l = r ? g(e.name) : null;
            return (0, i.jsxs)(
              "div",
              {
                children: [
                  (0, i.jsxs)("div", {
                    className:
                      "flex items-center p-2 hover:bg-gray-200 cursor-pointer ".concat(
                        t > 0 ? "pl-" + t * (m ? 4 : 6) : "",
                      ),
                    onClick: () => b(e),
                    children: [
                      (0, i.jsx)("div", {
                        className: "w-6 mr-1 text-gray-700 flex-shrink-0",
                        children:
                          "folder" === e.type &&
                          a &&
                          (s
                            ? (0, i.jsx)(d.Vr3, { size: 12 })
                            : (0, i.jsx)(d.X6T, { size: 12 })),
                      }),
                      (0, i.jsx)("div", {
                        className: "mr-2 flex-shrink-0",
                        children:
                          "folder" === e.type && s
                            ? (0, i.jsx)(d.g1V, {
                                className: "text-yellow-500",
                              })
                            : f(e.type),
                      }),
                      r
                        ? (0, i.jsx)("div", {
                            className: "flex-1 text-gray-900 min-w-0",
                            children: (0, i.jsxs)("div", {
                              className: "flex flex-col w-full",
                              children: [
                                (0, i.jsx)("span", {
                                  className:
                                    "truncate max-w-[140px] sm:max-w-xs",
                                  children: null == l ? void 0 : l.title,
                                }),
                                (null == l ? void 0 : l.artist) &&
                                  (0, i.jsx)("span", {
                                    className: "text-xs text-gray-600 truncate",
                                    children: l.artist,
                                  }),
                                m &&
                                  (0, i.jsxs)("div", {
                                    className:
                                      "flex justify-between text-xs text-gray-600 mt-1",
                                    children: [
                                      e.size &&
                                        (0, i.jsx)("span", {
                                          children: e.size,
                                        }),
                                      e.modified &&
                                        (0, i.jsx)("span", {
                                          children: e.modified,
                                        }),
                                    ],
                                  }),
                              ],
                            }),
                          })
                        : (0, i.jsxs)("div", {
                            className: "flex-1 min-w-0",
                            children: [
                              (0, i.jsx)("div", {
                                className:
                                  "text-gray-900 truncate max-w-[140px] sm:max-w-xs",
                                children: e.name,
                              }),
                              m &&
                                e.size &&
                                e.modified &&
                                (0, i.jsxs)("div", {
                                  className:
                                    "flex justify-between text-xs text-gray-600 mt-1",
                                  children: [
                                    (0, i.jsx)("span", { children: e.size }),
                                    (0, i.jsx)("span", {
                                      children: e.modified,
                                    }),
                                  ],
                                }),
                            ],
                          }),
                      !m &&
                        e.size &&
                        (0, i.jsx)("div", {
                          className:
                            "w-20 text-right text-sm text-gray-600 flex-shrink-0",
                          children: e.size,
                        }),
                      !m &&
                        e.modified &&
                        (0, i.jsx)("div", {
                          className:
                            "w-24 text-right text-sm text-gray-600 flex-shrink-0",
                          children: e.modified,
                        }),
                    ],
                  }),
                  s &&
                    a &&
                    (0, i.jsx)("div", {
                      children: e.children.map((e) => y(e, t + 1)),
                    }),
                ],
              },
              e.id,
            );
          };
        return (0, i.jsxs)("div", {
          className: "bg-white h-full flex flex-col",
          children: [
            (0, i.jsx)("div", {
              className: "bg-white border-b border-gray-300 p-1 sm:p-2",
              children: (0, i.jsxs)("div", {
                className: "flex items-center mb-1 sm:mb-2",
                children: [
                  (0, i.jsx)("button", {
                    className:
                      "bg-gray-200 hover:bg-gray-300 p-1 rounded mr-1 text-gray-700 flex-shrink-0",
                    children: (0, i.jsx)("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: (0, i.jsx)("path", {
                        d: "M15 18l-6-6 6-6",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }),
                    }),
                  }),
                  (0, i.jsx)("button", {
                    className:
                      "bg-gray-200 hover:bg-gray-300 p-1 rounded mr-2 sm:mr-4 text-gray-700 flex-shrink-0",
                    children: (0, i.jsx)("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: (0, i.jsx)("path", {
                        d: "M9 18l6-6-6-6",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }),
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className:
                      "border border-gray-300 rounded px-1 sm:px-2 py-1 flex-1 text-gray-900 bg-white text-xs sm:text-sm truncate",
                    children: c.join(" > "),
                  }),
                  (0, i.jsx)("button", {
                    className:
                      "bg-gray-200 hover:bg-gray-300 p-1 rounded ml-1 sm:ml-2 text-gray-700 flex-shrink-0",
                    children: (0, i.jsx)("svg", {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      children: (0, i.jsx)("path", {
                        d: "M21 21l-4.35-4.35M11 6a5 5 0 11-10 0 5 5 0 110 0z",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                      }),
                    }),
                  }),
                ],
              }),
            }),
            (0, i.jsx)("div", {
              className: "flex-1 overflow-auto",
              children: (0, i.jsxs)("div", {
                className: "p-1 sm:p-2",
                children: [
                  (0, i.jsxs)("div", {
                    className:
                      "flex bg-gray-100 p-1 sm:p-2 text-xs sm:text-sm font-medium text-gray-700 border-b border-gray-300",
                    children: [
                      (0, i.jsx)("div", {
                        className: "w-6 mr-1 flex-shrink-0",
                      }),
                      (0, i.jsx)("div", { className: "mr-2 flex-shrink-0" }),
                      (0, i.jsx)("div", {
                        className: "flex-1 min-w-0",
                        children: "Name",
                      }),
                      !m &&
                        (0, i.jsx)("div", {
                          className: "w-20 text-right flex-shrink-0",
                          children: "Size",
                        }),
                      !m &&
                        (0, i.jsx)("div", {
                          className: "w-24 text-right flex-shrink-0",
                          children: "Modified",
                        }),
                    ],
                  }),
                  (0, i.jsx)("div", {
                    className: "mt-1",
                    children: S.map((e) => y(e)),
                  }),
                ],
              }),
            }),
            (0, i.jsxs)("div", {
              className:
                "border-t border-gray-300 p-1 sm:p-2 text-xs sm:text-sm text-gray-600",
              children: [S.length, " items"],
            }),
          ],
        });
      }
      function E() {
        let [e, t] = (0, a.useState)("system"),
          [s, r] = (0, a.useState)(!1),
          [l, n] = (0, a.useState)(!0);
        (0, a.useEffect)(() => {
          let t = () => {
            let t = window.innerWidth < 640;
            (r(t), n(!t || (t && "" === e)));
          };
          return (
            t(),
            window.addEventListener("resize", t),
            () => {
              window.removeEventListener("resize", t);
            }
          );
        }, [e]);
        let c = [
            { id: "system", name: "System", icon: (0, i.jsx)(x.hyW, {}) },
            {
              id: "personalization",
              name: "Personalization",
              icon: (0, i.jsx)(x.Qam, {}),
            },
            { id: "accounts", name: "Accounts", icon: (0, i.jsx)(x.V4N, {}) },
            {
              id: "time",
              name: "Time & Language",
              icon: (0, i.jsx)(x.pIJ, {}),
            },
            {
              id: "accessibility",
              name: "Accessibility",
              icon: (0, i.jsx)(d.TIW, {}),
            },
            { id: "privacy", name: "Privacy", icon: (0, i.jsx)(d.JhU, {}) },
            { id: "language", name: "Language", icon: (0, i.jsx)(d.f35, {}) },
            {
              id: "notifications",
              name: "Notifications",
              icon: (0, i.jsx)(d.jNV, {}),
            },
            { id: "about", name: "About", icon: (0, i.jsx)(x.Y4n, {}) },
          ],
          o = (e) => {
            (t(e), s && n(!1));
          };
        return (0, i.jsxs)("div", {
          className: "bg-white h-full flex flex-col",
          children: [
            (0, i.jsx)("div", {
              className: "bg-win10-blue p-3 text-white",
              children: (0, i.jsx)("h2", {
                className: "text-lg font-medium",
                children: "Settings",
              }),
            }),
            (0, i.jsxs)("div", {
              className: "flex-1 flex overflow-hidden",
              children: [
                l &&
                  (0, i.jsx)("div", {
                    className:
                      "w-full sm:w-1/4 sm:min-w-[180px] border-r border-gray-300 overflow-y-auto",
                    children: (0, i.jsxs)("div", {
                      className: "p-2",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "relative bg-gray-100 rounded mb-4",
                          children: [
                            (0, i.jsx)("input", {
                              type: "text",
                              placeholder: "Find a setting...",
                              className:
                                "w-full p-2 bg-transparent border border-gray-300 rounded text-sm text-gray-900 focus:outline-none focus:border-win10-blue",
                            }),
                            (0, i.jsx)("svg", {
                              className: "absolute right-3 top-2 text-gray-600",
                              width: "16",
                              height: "16",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              children: (0, i.jsx)("path", {
                                d: "M21 21l-4.35-4.35M11 6a5 5 0 11-10 0 5 5 0 110 0z",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                              }),
                            }),
                          ],
                        }),
                        c.map((t) =>
                          (0, i.jsxs)(
                            "div",
                            {
                              className:
                                "flex items-center p-3 rounded cursor-pointer ".concat(
                                  e === t.id
                                    ? "bg-win10-blue text-white"
                                    : "hover:bg-gray-100 text-gray-900",
                                ),
                              onClick: () => o(t.id),
                              children: [
                                (0, i.jsx)("div", {
                                  className: "mr-3 text-xl",
                                  children: t.icon,
                                }),
                                (0, i.jsx)("span", {
                                  className: "text-sm sm:text-base",
                                  children: t.name,
                                }),
                              ],
                            },
                            t.id,
                          ),
                        ),
                      ],
                    }),
                  }),
                !l &&
                  (0, i.jsxs)("div", {
                    className: "flex-1 p-4 sm:p-6 overflow-y-auto",
                    children: [
                      s &&
                        (0, i.jsxs)("button", {
                          onClick: () => {
                            s && (n(!0), t(""));
                          },
                          className:
                            "flex items-center mb-4 text-win10-blue hover:underline",
                          children: [
                            (0, i.jsx)(x.K9R, { className: "mr-1" }),
                            " Back to Settings",
                          ],
                        }),
                      (() => {
                        switch (e) {
                          case "system":
                            return (0, i.jsxs)("div", {
                              children: [
                                (0, i.jsx)("h2", {
                                  className:
                                    "text-xl font-semibold mb-4 text-gray-900",
                                  children: "System",
                                }),
                                (0, i.jsxs)("div", {
                                  className: "grid grid-cols-1 gap-4",
                                  children: [
                                    (0, i.jsxs)("div", {
                                      className:
                                        "border border-gray-300 rounded p-4",
                                      children: [
                                        (0, i.jsx)("h3", {
                                          className:
                                            "font-medium mb-2 text-gray-900",
                                          children: "Display",
                                        }),
                                        (0, i.jsx)("p", {
                                          className:
                                            "text-sm text-gray-600 mb-2",
                                          children:
                                            "Adjust your display settings",
                                        }),
                                        (0, i.jsxs)("div", {
                                          className:
                                            "flex items-center justify-between mb-2",
                                          children: [
                                            (0, i.jsx)("span", {
                                              className:
                                                "text-sm text-gray-900",
                                              children: "Brightness",
                                            }),
                                            (0, i.jsx)("input", {
                                              type: "range",
                                              className: "w-32",
                                            }),
                                          ],
                                        }),
                                        (0, i.jsxs)("div", {
                                          className:
                                            "flex items-center justify-between",
                                          children: [
                                            (0, i.jsx)("span", {
                                              className:
                                                "text-sm text-gray-900",
                                              children: "Night mode",
                                            }),
                                            (0, i.jsxs)("label", {
                                              className:
                                                "relative inline-block w-10 h-5",
                                              children: [
                                                (0, i.jsx)("input", {
                                                  type: "checkbox",
                                                  className:
                                                    "opacity-0 w-0 h-0",
                                                }),
                                                (0, i.jsx)("span", {
                                                  className:
                                                    "absolute cursor-pointer inset-0 bg-gray-300 rounded-full transition-all before:absolute before:content-[''] before:h-4 before:w-4 before:left-0.5 before:bottom-0.5 before:bg-white before:rounded-full before:transition-all checked:bg-win10-blue checked:before:translate-x-5",
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "border border-gray-300 rounded p-4",
                                      children: [
                                        (0, i.jsx)("h3", {
                                          className:
                                            "font-medium mb-2 text-gray-900",
                                          children: "Sound",
                                        }),
                                        (0, i.jsx)("p", {
                                          className:
                                            "text-sm text-gray-600 mb-2",
                                          children: "Adjust sound settings",
                                        }),
                                        (0, i.jsxs)("div", {
                                          className:
                                            "flex items-center justify-between",
                                          children: [
                                            (0, i.jsx)("span", {
                                              className:
                                                "text-sm text-gray-900",
                                              children: "Volume",
                                            }),
                                            (0, i.jsx)("input", {
                                              type: "range",
                                              className: "w-32",
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            });
                          case "personalization":
                            return (0, i.jsxs)("div", {
                              children: [
                                (0, i.jsx)("h2", {
                                  className:
                                    "text-xl font-semibold mb-4 text-gray-900",
                                  children: "Personalization",
                                }),
                                (0, i.jsxs)("div", {
                                  className:
                                    "grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4",
                                  children: [
                                    (0, i.jsxs)("div", {
                                      className:
                                        "border border-win10-blue rounded p-2 cursor-pointer",
                                      children: [
                                        (0, i.jsx)("div", {
                                          className:
                                            "bg-win10-blue h-20 rounded",
                                        }),
                                        (0, i.jsx)("p", {
                                          className:
                                            "text-xs mt-1 text-center text-gray-900",
                                          children: "Blue",
                                        }),
                                      ],
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "border border-gray-300 rounded p-2 cursor-pointer",
                                      children: [
                                        (0, i.jsx)("div", {
                                          className:
                                            "bg-green-600 h-20 rounded",
                                        }),
                                        (0, i.jsx)("p", {
                                          className:
                                            "text-xs mt-1 text-center text-gray-900",
                                          children: "Green",
                                        }),
                                      ],
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "border border-gray-300 rounded p-2 cursor-pointer",
                                      children: [
                                        (0, i.jsx)("div", {
                                          className: "bg-red-600 h-20 rounded",
                                        }),
                                        (0, i.jsx)("p", {
                                          className:
                                            "text-xs mt-1 text-center text-gray-900",
                                          children: "Red",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, i.jsxs)("div", {
                                  className:
                                    "border border-gray-300 rounded p-4",
                                  children: [
                                    (0, i.jsx)("h3", {
                                      className:
                                        "font-medium mb-2 text-gray-900",
                                      children: "Theme",
                                    }),
                                    (0, i.jsxs)("div", {
                                      className: "flex items-center space-x-4",
                                      children: [
                                        (0, i.jsx)("button", {
                                          className:
                                            "px-3 py-1 bg-white border border-gray-300 rounded text-sm text-gray-900",
                                          children: "Light",
                                        }),
                                        (0, i.jsx)("button", {
                                          className:
                                            "px-3 py-1 bg-gray-800 text-white border border-gray-300 rounded text-sm",
                                          children: "Dark",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            });
                          case "about":
                            return (0, i.jsxs)("div", {
                              children: [
                                (0, i.jsx)("h2", {
                                  className:
                                    "text-xl font-semibold mb-4 text-gray-900",
                                  children: "About",
                                }),
                                (0, i.jsxs)("div", {
                                  className:
                                    "border border-gray-300 rounded p-4",
                                  children: [
                                    (0, i.jsx)("h3", {
                                      className:
                                        "font-medium mb-2 text-gray-900",
                                      children: "Windows 10 Birthday Edition",
                                    }),
                                    (0, i.jsx)("p", {
                                      className: "text-sm text-gray-600 mb-4",
                                      children:
                                        "Special edition created for your birthday!",
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "flex flex-col sm:flex-row sm:items-center mb-2",
                                      children: [
                                        (0, i.jsx)("span", {
                                          className:
                                            "text-sm font-medium w-32 text-gray-900",
                                          children: "Version:",
                                        }),
                                        (0, i.jsx)("span", {
                                          className: "text-sm text-gray-900",
                                          children: "10.0.19045.2075",
                                        }),
                                      ],
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "flex flex-col sm:flex-row sm:items-center mb-2",
                                      children: [
                                        (0, i.jsx)("span", {
                                          className:
                                            "text-sm font-medium w-32 text-gray-900",
                                          children: "Build:",
                                        }),
                                        (0, i.jsx)("span", {
                                          className: "text-sm text-gray-900",
                                          children: "Birthday Build",
                                        }),
                                      ],
                                    }),
                                    (0, i.jsxs)("div", {
                                      className:
                                        "flex flex-col sm:flex-row sm:items-center",
                                      children: [
                                        (0, i.jsx)("span", {
                                          className:
                                            "text-sm font-medium w-32 text-gray-900",
                                          children: "Made with:",
                                        }),
                                        (0, i.jsx)("span", {
                                          className: "text-sm text-gray-900",
                                          children:
                                            "❤️ Special for your birthday",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            });
                          default:
                            return (0, i.jsx)("div", {
                              className:
                                "flex flex-col items-center justify-center h-full",
                              children: (0, i.jsx)("p", {
                                className: "text-gray-500",
                                children: "Select a category to view settings",
                              }),
                            });
                        }
                      })(),
                    ],
                  }),
              ],
            }),
          ],
        });
      }
      function z(e) {
        let {
            initialMediaType: t,
            initialMediaName: s,
            isMinimized: r,
            isActive: l,
            onUpdatePlayingStatus: x,
          } = e,
          [u, m] = (0, a.useState)(!1),
          [h, p] = (0, a.useState)(0),
          [f, g] = (0, a.useState)(0),
          [b, y] = (0, a.useState)([]),
          [j, w] = (0, a.useState)(0),
          [v, N] = (0, a.useState)(0),
          [k, S] = (0, a.useState)(0),
          [C, E] = (0, a.useState)(!1),
          z = (0, a.useRef)(null),
          F = (0, a.useRef)(null),
          P = (0, a.useRef)({
            isPlaying: !1,
            currentTime: 0,
            wasMinimized: !1,
          }),
          T = [
            {
              id: 1,
              title: "Kinanthi Anjg",
              artist: "Naufal, S.AI",
              displayName: "Kinanthi Anjg - Naufal, S.AI",
              cover: "images/music/fotocover1.jpg",
              audioSrc: "music/lagu1.mp3",
              fileName: "lagu1.mp3",
              duration: 340,
            },
            {
              id: 2,
              title: "PH",
              artist: "Naufal, S.AI",
              displayName: "PH - Naufal, S.AI",
              cover: "images/music/fotocover2.jpg",
              audioSrc: "music/lagu2.mp3",
              fileName: "lagu2.mp3",
              duration: 271,
            },
            {
              id: 3,
              title: "Dia",
              artist: "Maliq & D'Essentials",
              displayName: "Dia - Maliq & D'Essentials",
              cover: "images/music/fotocover3.jpg",
              audioSrc: "music/lagu3.mp3",
              fileName: "lagu3.mp3",
              duration: 254,
            },
            {
              id: 4,
              title: "Menghujam Jantungku",
              artist: "Tompi",
              displayName: "Menghujam Jantungku - Tompi",
              cover: "images/music/fotocover4.jpg",
              audioSrc: "music/lagu4.mp3",
              fileName: "lagu4.mp3",
              duration: 222,
            },
            {
              id: 5,
              title: "Tunggu Apa Lagi",
              artist: "Nyoman Paul",
              displayName: "Tunggu Apa Lagi - Nyoman Paul",
              cover: "images/music/fotocover5.jpg",
              audioSrc: "music/lagu5.mp3",
              fileName: "lagu5.mp3",
              duration: 218,
            },
          ];
        ((0, a.useEffect)(() => {
          if (s && "music" === t) {
            let e = T.findIndex((e) => e.fileName === s);
            -1 !== e &&
              (p(e),
              m(!0),
              z.current &&
                ((z.current.src = T[e].audioSrc),
                z.current.play().catch((e) => {
                  (console.error("Error playing audio:", e), m(!1));
                })));
          }
        }, [s, t]),
          (0, a.useEffect)(() => {
            ((z.current = new Audio(T[h].audioSrc)),
              z.current.addEventListener("loadedmetadata", () => {
                z.current && N(z.current.duration);
              }));
            let e = () => {
              z.current &&
                (S(z.current.currentTime),
                g((z.current.currentTime / z.current.duration) * 100));
            };
            return (
              z.current.addEventListener("timeupdate", e),
              z.current.addEventListener("ended", L),
              () => {
                if (z.current) {
                  let t = z.current;
                  ((P.current = {
                    isPlaying: !t.paused,
                    currentTime: t.currentTime,
                    wasMinimized: r || !1,
                  }),
                    r ||
                      (t.pause(),
                      t.removeEventListener("loadedmetadata", () => {}),
                      t.removeEventListener("timeupdate", e),
                      t.removeEventListener("ended", L),
                      (t.src = ""),
                      (z.current = null)));
                }
              }
            );
          }, []));
        let M = () => {
          (z.current &&
            (z.current.pause(), (z.current.src = ""), (z.current = null)),
            F.current && (clearInterval(F.current), (F.current = null)));
        };
        ((0, a.useEffect)(
          () => () => {
            P.current.wasMinimized || M();
          },
          [],
        ),
          (0, a.useEffect)(() => {
            z.current &&
              (z.current.pause(),
              (z.current.src = T[h].audioSrc),
              u &&
                z.current.play().catch((e) => {
                  (console.error("Error playing audio:", e), m(!1));
                }));
          }, [h]),
          (0, a.useEffect)(() => {
            if (z.current) {
              let e = z.current;
              u && e.paused
                ? e.play().catch((e) => {
                    (console.error("Error playing audio from effect:", e),
                      m(!1));
                  })
                : u || e.paused || e.pause();
            }
          }, [u]),
          (0, a.useEffect)(() => {
            if (x && T[h]) {
              let e = {
                title: T[h].title,
                artist: T[h].artist,
                cover: T[h].cover,
              };
              setTimeout(() => {
                x(u, e);
              }, 0);
            }
          }, [u, h]),
          (0, a.useEffect)(() => {
            r
              ? ((P.current.wasMinimized = !0),
                z.current &&
                  ((P.current.isPlaying = u),
                  (P.current.currentTime = z.current.currentTime)))
              : !r &&
                P.current.wasMinimized &&
                ((P.current.wasMinimized = !1),
                z.current &&
                  (m(!z.current.paused),
                  S(z.current.currentTime),
                  g((z.current.currentTime / z.current.duration) * 100)));
          }, [r, l, u]));
        let L = () => {
            (w(1), p((e) => (e + 1) % T.length), g(0));
          },
          B = (e) => {
            let t = Math.floor(e / 60),
              s = Math.floor(e % 60);
            return ""
              .concat(t, ":")
              .concat(s < 10 ? "0" : "")
              .concat(s);
          },
          I = (e, t) => {
            (t.stopPropagation(),
              b.includes(e) ? y(b.filter((t) => t !== e)) : y([...b, e]));
          };
        return (
          (0, a.useEffect)(() => {
            h >= T.length && p(0);
          }, [h, T]),
          (0, a.useEffect)(() => {
            if (z.current) {
              let e = () => {
                u ? ((z.current.currentTime = 0), z.current.play()) : L();
              };
              return (
                z.current.addEventListener("ended", e),
                u &&
                  z.current.paused &&
                  z.current
                    .play()
                    .catch((e) => console.error("Error playing audio:", e)),
                () => {
                  z.current && z.current.removeEventListener("ended", e);
                }
              );
            }
          }, [u, h, L]),
          (0, a.useEffect)(() => {
            let e,
              t = () => {
                if (z.current && u && !C) {
                  let s = z.current.currentTime,
                    i = z.current.duration || 0;
                  (i > 0 && (g((s / i) * 100), S(s)),
                    (e = requestAnimationFrame(t)));
                }
              };
            return (
              u && !C && T.length > 0 && (e = requestAnimationFrame(t)),
              () => {
                e && cancelAnimationFrame(e);
              }
            );
          }, [u, C]),
          (0, a.useEffect)(() => {
            x &&
              x(
                u,
                u && T[h]
                  ? {
                      title: T[h].title,
                      artist: T[h].artist,
                      cover: T[h].cover,
                    }
                  : { title: "", artist: "", cover: "" },
              );
          }, [u, h]),
          (0, i.jsxs)("div", {
            className: "flex flex-col h-full bg-black text-white overflow-auto",
            children: [
              (0, i.jsx)("div", {
                className:
                  "flex items-center p-4 bg-gradient-to-b from-[#242424] to-[#121212]",
                children: (0, i.jsxs)("div", {
                  className: "flex items-center",
                  children: [
                    (0, i.jsx)(d.geR, {
                      className: "text-[#1DB954] text-2xl mr-2",
                    }),
                    (0, i.jsx)("h2", {
                      className: "text-lg font-bold",
                      children: "Spotify",
                    }),
                  ],
                }),
              }),
              (0, i.jsxs)("div", {
                className:
                  "flex flex-col items-center bg-gradient-to-b from-[#121212] to-black pt-4 pb-6",
                children: [
                  (0, i.jsxs)("div", {
                    className:
                      "relative mb-6 w-full max-w-[300px] aspect-square perspective",
                    children: [
                      (0, i.jsx)(c.N, {
                        initial: !1,
                        mode: "popLayout",
                        children: (0, i.jsx)(
                          n.P.div,
                          {
                            initial: {
                              opacity: 0,
                              x: 200 * j,
                              rotateY: 45 * j,
                              zIndex: 1,
                            },
                            animate: {
                              opacity: 1,
                              x: 0,
                              rotateY: 0,
                              zIndex: 10,
                            },
                            exit: {
                              opacity: 0,
                              x: -200 * j,
                              rotateY: -45 * j,
                              zIndex: 0,
                            },
                            transition: { duration: 0.4 },
                            className:
                              "w-full h-full shadow-xl absolute inset-0",
                            children: (0, i.jsx)("img", {
                              src: T[h].cover,
                              alt: T[h].title,
                              className: "w-full h-full object-cover",
                              width: 300,
                              height: 300,
                              priority: !0,
                            }),
                          },
                          h,
                        ),
                      }),
                      (0, i.jsx)("div", {
                        className:
                          "absolute top-[10%] left-[-5%] w-[90%] h-[90%] bg-black opacity-50 rounded-md transform -rotate-6 -z-10",
                      }),
                      (0, i.jsx)("div", {
                        className:
                          "absolute top-[5%] right-[-5%] w-[90%] h-[90%] bg-black opacity-30 rounded-md transform rotate-6 -z-20",
                      }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className:
                      "flex items-center justify-between w-full max-w-[300px] px-2 mb-4",
                    children: [
                      (0, i.jsxs)("div", {
                        className: "flex-1",
                        children: [
                          (0, i.jsx)("h3", {
                            className: "text-xl font-bold truncate",
                            children: T[h].title,
                          }),
                          (0, i.jsx)("p", {
                            className: "text-sm text-gray-400",
                            children: T[h].artist,
                          }),
                        ],
                      }),
                      (0, i.jsxs)("div", {
                        className: "flex items-center",
                        children: [
                          (0, i.jsx)("button", {
                            className: "p-2 text-gray-400 hover:text-white",
                            onClick: (e) => I(T[h].id, e),
                            children: b.includes(T[h].id)
                              ? (0, i.jsx)(d.Mbv, {
                                  className: "text-[#1DB954]",
                                })
                              : (0, i.jsx)(d.sOK, {}),
                          }),
                          (0, i.jsx)("button", {
                            className: "p-2 text-gray-400 hover:text-white",
                            children: (0, i.jsx)(d.HFM, {}),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, i.jsx)("div", {
                    className: "w-full max-w-[300px] px-2",
                    children: (0, i.jsxs)("div", {
                      className: "flex items-center text-xs text-gray-400 mb-2",
                      children: [
                        (0, i.jsx)("span", {
                          className: "w-8",
                          children: B(k),
                        }),
                        (0, i.jsx)("div", {
                          className: "flex-1 mx-2 cursor-pointer",
                          onClick: (e) => {
                            if (z.current) {
                              let t = e.currentTarget,
                                s =
                                  ((e.clientX -
                                    t.getBoundingClientRect().left) /
                                    t.clientWidth) *
                                  100,
                                i = (s / 100) * z.current.duration;
                              ((z.current.currentTime = i), g(s));
                            }
                          },
                          children: (0, i.jsx)("div", {
                            className: "h-[3px] bg-gray-700 rounded-full",
                            children: (0, i.jsx)("div", {
                              className:
                                "h-full bg-white rounded-full relative",
                              style: { width: "".concat(f, "%") },
                              children: (0, i.jsx)("div", {
                                className:
                                  "absolute w-3 h-3 bg-white rounded-full -right-1.5 -top-1 opacity-0 hover:opacity-100 cursor-pointer",
                              }),
                            }),
                          }),
                        }),
                        (0, i.jsx)("span", {
                          className: "w-8 text-right",
                          children: B(v),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, i.jsxs)("div", {
                className: "flex items-center justify-center py-4 bg-black",
                children: [
                  (0, i.jsx)("button", {
                    className: "mx-5 text-gray-400 hover:text-white",
                    children: (0, i.jsx)(d.dhv, { className: "text-sm" }),
                  }),
                  (0, i.jsx)("button", {
                    className: "mx-5 text-gray-300 hover:text-white",
                    onClick: () => {
                      (w(-1), p((e) => (e - 1 + T.length) % T.length), g(0));
                    },
                    children: (0, i.jsx)(d.ttb, { size: 20 }),
                  }),
                  (0, i.jsx)(n.P.button, {
                    className:
                      "mx-5 bg-white rounded-full w-12 h-12 flex items-center justify-center border-2 border-white hover:scale-105 transition-transform",
                    onClick: () => {
                      m((e) => {
                        let t = !e;
                        return (
                          z.current &&
                            (t
                              ? z.current
                                  .play()
                                  .catch(
                                    (t) => (
                                      console.error("Error playing audio:", t),
                                      e
                                    ),
                                  )
                              : z.current.pause()),
                          t
                        );
                      });
                    },
                    whileTap: { scale: 0.9 },
                    initial: !1,
                    animate: u
                      ? { scale: [1, 0.8, 1], transition: { duration: 0.2 } }
                      : { scale: 1 },
                    children: u
                      ? (0, i.jsxs)("svg", {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          children: [
                            (0, i.jsx)("rect", {
                              x: "6",
                              y: "4",
                              width: "4",
                              height: "16",
                              rx: "1",
                              fill: "black",
                            }),
                            (0, i.jsx)("rect", {
                              x: "14",
                              y: "4",
                              width: "4",
                              height: "16",
                              rx: "1",
                              fill: "black",
                            }),
                          ],
                        })
                      : (0, i.jsx)("svg", {
                          width: "18",
                          height: "18",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          xmlns: "http://www.w3.org/2000/svg",
                          children: (0, i.jsx)("path", {
                            d: "M8 5.14v13.72c0 .23 0 .34.06.41a.5.5 0 0 0 .39.22c.16.01.29-.06.55-.21l8.38-4.78c.25-.15.38-.22.42-.32a.5.5 0 0 0 0-.36c-.04-.1-.17-.17-.42-.32L9 5.7c-.26-.14-.39-.21-.55-.2a.5.5 0 0 0-.39.22C8 5.8 8 5.9 8 6.14Z",
                            fill: "black",
                          }),
                        }),
                  }),
                  (0, i.jsx)("button", {
                    className: "mx-5 text-gray-300 hover:text-white",
                    onClick: L,
                    children: (0, i.jsx)(d.FH8, { size: 20 }),
                  }),
                  (0, i.jsx)("button", {
                    className: "mx-5 text-gray-400 hover:text-white",
                    children: (0, i.jsx)(d.Lsu, { className: "text-sm" }),
                  }),
                ],
              }),
              (0, i.jsxs)("div", {
                className: "flex-1 bg-black p-4 pt-6 border-t border-gray-800",
                children: [
                  (0, i.jsx)("h3", {
                    className: "text-white text-lg font-bold mb-4",
                    children: "Birthday Playlist",
                  }),
                  (0, i.jsx)("div", {
                    className: "space-y-2",
                    children: T.map((e, t) =>
                      (0, i.jsxs)(
                        n.P.div,
                        {
                          className:
                            "flex items-center p-2 rounded-md hover:bg-[#282828] cursor-pointer ".concat(
                              h === t ? "bg-[#282828]" : "",
                            ),
                          onClick: () => {
                            (w(t > h ? 1 : -1), p(t), g(0), u || m(!0));
                          },
                          whileTap: { scale: 0.98 },
                          children: [
                            (0, i.jsxs)("div", {
                              className:
                                "w-10 h-10 mr-3 relative overflow-hidden rounded",
                              children: [
                                (0, i.jsx)("img", {
                                  src: e.cover,
                                  alt: e.title,
                                  className: "w-full h-full object-cover",
                                }),
                                h === t &&
                                  u &&
                                  (0, i.jsx)("div", {
                                    className:
                                      "absolute inset-0 flex items-center justify-center bg-black bg-opacity-50",
                                    children: (0, i.jsxs)("div", {
                                      className:
                                        "flex items-center space-x-0.5",
                                      children: [
                                        (0, i.jsx)(n.P.div, {
                                          className: "w-1 h-3 bg-[#1DB954]",
                                          animate: { height: [2, 4, 2] },
                                          transition: {
                                            repeat: 1 / 0,
                                            duration: 0.85,
                                            ease: "easeInOut",
                                          },
                                        }),
                                        (0, i.jsx)(n.P.div, {
                                          className: "w-1 h-2 bg-[#1DB954]",
                                          animate: { height: [4, 1, 4] },
                                          transition: {
                                            repeat: 1 / 0,
                                            duration: 0.95,
                                            ease: "easeInOut",
                                            delay: 0.1,
                                          },
                                        }),
                                        (0, i.jsx)(n.P.div, {
                                          className: "w-1 h-4 bg-[#1DB954]",
                                          animate: { height: [1, 3, 1] },
                                          transition: {
                                            repeat: 1 / 0,
                                            duration: 0.77,
                                            ease: "easeInOut",
                                            delay: 0.2,
                                          },
                                        }),
                                      ],
                                    }),
                                  }),
                              ],
                            }),
                            (0, i.jsxs)("div", {
                              className: "flex-1 min-w-0",
                              children: [
                                (0, i.jsx)("h4", {
                                  className:
                                    "text-sm font-medium truncate ".concat(
                                      h === t ? "text-[#1DB954]" : "text-white",
                                    ),
                                  children: e.title,
                                }),
                                (0, i.jsx)("p", {
                                  className: "text-xs text-gray-400 truncate",
                                  children: e.artist,
                                }),
                              ],
                            }),
                            (0, i.jsxs)("div", {
                              className: "flex items-center",
                              children: [
                                (0, i.jsx)(n.P.button, {
                                  className:
                                    "p-1 mr-2 text-gray-400 hover:text-white",
                                  onClick: (t) => I(e.id, t),
                                  whileTap: { scale: 0.8 },
                                  children: b.includes(e.id)
                                    ? (0, i.jsx)(n.P.div, {
                                        initial: { scale: 0 },
                                        animate: { scale: 1 },
                                        transition: {
                                          type: "spring",
                                          stiffness: 300,
                                          damping: 15,
                                        },
                                        children: (0, i.jsx)(d.Mbv, {
                                          className: "text-[#1DB954]",
                                        }),
                                      })
                                    : (0, i.jsx)(d.sOK, {}),
                                }),
                                (0, i.jsx)("span", {
                                  className: "text-xs text-gray-400",
                                  children: B(e.duration),
                                }),
                              ],
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                ],
              }),
              (0, i.jsx)("div", {
                className:
                  "p-3 bg-gradient-to-t from-[#121212] to-black text-xs text-center text-gray-400",
                children: (0, i.jsx)("p", {}),
              }),
            ],
          })
        );
      }
      var F = s(1013);
      function P() {
        let e = (0, a.useRef)(null),
          [t, s] = (0, a.useState)(!1),
          [r, l] = (0, a.useState)("#000000"),
          [n, c] = (0, a.useState)(5),
          [o, x] = (0, a.useState)("brush"),
          [u, m] = (0, a.useState)([]),
          [h, p] = (0, a.useState)(-1),
          [f, g] = (0, a.useState)(!1);
        (0, a.useEffect)(() => {
          let e = () => {
            g(window.innerWidth < 640);
          };
          return (
            e(),
            window.addEventListener("resize", e),
            () => {
              window.removeEventListener("resize", e);
            }
          );
        }, []);
        let b = [
            "#000000",
            "#FFFFFF",
            "#FF0000",
            "#00FF00",
            "#0000FF",
            "#FFFF00",
            "#FF00FF",
            "#00FFFF",
          ],
          y = f ? [2, 5, 10] : [2, 5, 10, 15, 20];
        ((0, a.useEffect)(() => {
          let t = e.current;
          if (!t) return;
          let s = t.getContext("2d");
          s &&
            ((s.fillStyle = "#FFFFFF"),
            s.fillRect(0, 0, t.width, t.height),
            j());
        }, []),
          (0, a.useEffect)(() => {
            let t = () => {
              let t = e.current;
              if (!t) return;
              let s = t.parentElement;
              if (s)
                if (
                  (f
                    ? ((t.width = Math.min(s.clientWidth - 4, 800)),
                      (t.height = Math.min(0.95 * t.width, 600)))
                    : ((t.width = 800), (t.height = 600)),
                  h >= 0 && u.length > 0)
                ) {
                  let e = t.getContext("2d");
                  e && e.putImageData(u[h], 0, 0);
                } else {
                  let e = t.getContext("2d");
                  e &&
                    ((e.fillStyle = "#FFFFFF"),
                    e.fillRect(0, 0, t.width, t.height));
                }
            };
            return (
              t(),
              window.addEventListener("resize", t),
              () => {
                window.removeEventListener("resize", t);
              }
            );
          }, [f, u, h]));
        let j = () => {
            let t = e.current;
            if (!t) return;
            let s = t.getContext("2d");
            if (!s) return;
            let i = s.getImageData(0, 0, t.width, t.height);
            (h < u.length - 1 && m(u.slice(0, h + 1)),
              m([...u.slice(0, h + 1), i]),
              p(h + 1));
          },
          w = () => {
            if (h <= 0) return;
            let t = e.current;
            if (!t) return;
            let s = t.getContext("2d");
            if (!s) return;
            let i = h - 1;
            (s.putImageData(u[i], 0, 0), p(i));
          },
          v = (t) => {
            let i,
              a,
              l = e.current;
            if (!l) return;
            let c = l.getContext("2d");
            if (c) {
              if ((s(!0), "touches" in t)) {
                let e = l.getBoundingClientRect();
                ((i = t.touches[0].clientX - e.left),
                  (a = t.touches[0].clientY - e.top));
              } else ((i = t.nativeEvent.offsetX), (a = t.nativeEvent.offsetY));
              if ("fill" === o) {
                (S(i, a), j());
                return;
              }
              (c.beginPath(),
                c.moveTo(i, a),
                (c.lineCap = "round"),
                (c.lineJoin = "round"),
                (c.lineWidth = n),
                (c.strokeStyle = "eraser" === o ? "#FFFFFF" : r));
            }
          },
          N = (s) => {
            let i, a;
            if (!t) return;
            let r = e.current;
            if (!r) return;
            let l = r.getContext("2d");
            if (l) {
              if ("touches" in s) {
                let e = r.getBoundingClientRect();
                ((i = s.touches[0].clientX - e.left),
                  (a = s.touches[0].clientY - e.top));
              } else ((i = s.nativeEvent.offsetX), (a = s.nativeEvent.offsetY));
              (l.lineTo(i, a), l.stroke());
            }
          },
          k = () => {
            if (!t) return;
            let i = e.current;
            if (!i) return;
            let a = i.getContext("2d");
            a && (a.closePath(), s(!1), j());
          },
          S = (t, s) => {
            let i = e.current;
            if (!i) return;
            let a = i.getContext("2d");
            if (!a) return;
            let l = a.getImageData(0, 0, i.width, i.height),
              n = l.data,
              c = i.width,
              o = i.height,
              d = C(l, t, s),
              x = E(r);
            if (!x) return;
            let u = [x.r, x.g, x.b, 255];
            if (d[0] === u[0] && d[1] === u[1] && d[2] === u[2]) return;
            let m = [{ x: t, y: s }],
              h = new Set();
            for (; m.length > 0; ) {
              let { x: e, y: t } = m.pop();
              if (
                e < 0 ||
                e >= c ||
                t < 0 ||
                t >= o ||
                h.has("".concat(e, ",").concat(t))
              )
                continue;
              let s = C(l, e, t);
              if (s[0] !== d[0] || s[1] !== d[1] || s[2] !== d[2]) continue;
              h.add("".concat(e, ",").concat(t));
              let i = (t * c + e) * 4;
              ((n[i] = u[0]),
                (n[i + 1] = u[1]),
                (n[i + 2] = u[2]),
                (n[i + 3] = u[3]),
                m.push({ x: e + 1, y: t }),
                m.push({ x: e - 1, y: t }),
                m.push({ x: e, y: t + 1 }),
                m.push({ x: e, y: t - 1 }));
            }
            a.putImageData(l, 0, 0);
          },
          C = (e, t, s) => {
            let i = e.data,
              a = (Math.floor(s) * e.width + Math.floor(t)) * 4;
            return [i[a], i[a + 1], i[a + 2], i[a + 3]];
          },
          E = (e) => {
            let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
            return t
              ? {
                  r: parseInt(t[1], 16),
                  g: parseInt(t[2], 16),
                  b: parseInt(t[3], 16),
                }
              : null;
          },
          z = () => {
            let t = e.current;
            if (!t) return;
            let s = t.getContext("2d");
            s &&
              ((s.fillStyle = "#FFFFFF"),
              s.fillRect(0, 0, t.width, t.height),
              j());
          },
          P = () => {
            let t = e.current;
            if (!t) return;
            let s = document.createElement("a");
            ((s.download = "windows-birthday-paint.png"),
              (s.href = t.toDataURL("image/png")),
              s.click());
          };
        return (0, i.jsxs)("div", {
          className: "flex flex-col h-full bg-gray-100",
          children: [
            f
              ? (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)("div", {
                      className:
                        "flex justify-between p-2 border-b border-gray-300 bg-gray-200",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "flex space-x-2",
                          children: [
                            (0, i.jsx)("button", {
                              className: "p-2 rounded-lg ".concat(
                                "brush" === o
                                  ? "bg-blue-500 text-white"
                                  : "bg-white hover:bg-gray-100",
                              ),
                              onClick: () => x("brush"),
                              title: "Brush",
                              children: (0, i.jsx)(d.IFh, {
                                size: 20,
                                className:
                                  "brush" === o ? "text-white" : "text-black",
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className: "p-2 rounded-lg ".concat(
                                "eraser" === o
                                  ? "bg-blue-500 text-white"
                                  : "bg-white hover:bg-gray-100",
                              ),
                              onClick: () => x("eraser"),
                              title: "Eraser",
                              children: (0, i.jsx)(d.Gml, {
                                size: 20,
                                className:
                                  "eraser" === o ? "text-white" : "text-black",
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className: "p-2 rounded-lg ".concat(
                                "fill" === o
                                  ? "bg-blue-500 text-white"
                                  : "bg-white hover:bg-gray-100",
                              ),
                              onClick: () => x("fill"),
                              title: "Fill",
                              children: (0, i.jsx)(d.Ngt, {
                                size: 20,
                                className:
                                  "fill" === o ? "text-white" : "text-black",
                              }),
                            }),
                          ],
                        }),
                        (0, i.jsxs)("div", {
                          className: "flex space-x-2",
                          children: [
                            (0, i.jsx)("button", {
                              className:
                                "p-2 rounded-lg bg-white hover:bg-gray-100",
                              onClick: w,
                              disabled: h <= 0,
                              title: "Undo",
                              children: (0, i.jsx)(d.tMu, {
                                size: 20,
                                className:
                                  h <= 0 ? "text-gray-400" : "text-black",
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className:
                                "p-2 rounded-lg bg-white hover:bg-gray-100",
                              onClick: z,
                              title: "Clear",
                              children: (0, i.jsx)(d.qbC, {
                                size: 20,
                                className: "text-black",
                              }),
                            }),
                            (0, i.jsx)("button", {
                              className:
                                "p-2 rounded-lg bg-white hover:bg-gray-100",
                              onClick: P,
                              title: "Save",
                              children: (0, i.jsx)(d.dIn, {
                                size: 20,
                                className: "text-black",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className:
                        "flex flex-col p-2 bg-gray-200 border-b border-gray-300",
                      children: [
                        (0, i.jsx)("div", {
                          className: "flex justify-center mb-2 flex-wrap",
                          children: b.map((e) =>
                            (0, i.jsx)(
                              "button",
                              {
                                className: "w-8 h-8 m-1 rounded-full ".concat(
                                  r === e ? "ring-3 ring-blue-500" : "",
                                ),
                                style: { backgroundColor: e },
                                onClick: () => l(e),
                                title: e,
                              },
                              e,
                            ),
                          ),
                        }),
                        (0, i.jsx)("div", {
                          className: "flex justify-center space-x-3",
                          children: y.map((e) =>
                            (0, i.jsx)(
                              "button",
                              {
                                className:
                                  "w-8 h-8 rounded-lg flex items-center justify-center ".concat(
                                    n === e
                                      ? "bg-blue-500 text-white"
                                      : "bg-white hover:bg-gray-100",
                                  ),
                                onClick: () => c(e),
                                title: "".concat(e, "px"),
                                children: (0, i.jsx)("div", {
                                  className: "rounded-full ".concat(
                                    n === e && 2 === n
                                      ? "bg-white"
                                      : "bg-black",
                                  ),
                                  style: {
                                    width: "".concat(e / 1.5, "px"),
                                    height: "".concat(e / 1.5, "px"),
                                  },
                                }),
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                })
              : (0, i.jsxs)("div", {
                  className:
                    "bg-gray-200 p-2 border-b border-gray-300 flex items-center flex-wrap",
                  children: [
                    (0, i.jsxs)("div", {
                      className: "flex space-x-2 mr-4 mb-1",
                      children: [
                        (0, i.jsx)("button", {
                          className: "p-2 rounded ".concat(
                            "brush" === o
                              ? "bg-blue-500 text-white"
                              : "bg-white hover:bg-gray-100",
                          ),
                          onClick: () => x("brush"),
                          title: "Brush",
                          children: (0, i.jsx)(d.IFh, {
                            className:
                              "brush" === o ? "text-white" : "text-black",
                          }),
                        }),
                        (0, i.jsx)("button", {
                          className: "p-2 rounded ".concat(
                            "eraser" === o
                              ? "bg-blue-500 text-white"
                              : "bg-white hover:bg-gray-100",
                          ),
                          onClick: () => x("eraser"),
                          title: "Eraser",
                          children: (0, i.jsx)(d.Gml, {
                            className:
                              "eraser" === o ? "text-white" : "text-black",
                          }),
                        }),
                        (0, i.jsx)("button", {
                          className: "p-2 rounded ".concat(
                            "fill" === o
                              ? "bg-blue-500 text-white"
                              : "bg-white hover:bg-gray-100",
                          ),
                          onClick: () => x("fill"),
                          title: "Fill",
                          children: (0, i.jsx)(d.Ngt, {
                            className:
                              "fill" === o ? "text-white" : "text-black",
                          }),
                        }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "flex items-center mr-4 mb-1",
                      children: [
                        (0, i.jsx)(F.dJp, { className: "mr-2 text-black" }),
                        (0, i.jsx)("div", {
                          className: "flex space-x-1",
                          children: [
                            ...b,
                            "#FFA500",
                            "#800080",
                            "#A52A2A",
                            "#808080",
                          ].map((e) =>
                            (0, i.jsx)(
                              "button",
                              {
                                className: "w-6 h-6 rounded-full ".concat(
                                  r === e ? "ring-2 ring-blue-500" : "",
                                ),
                                style: { backgroundColor: e },
                                onClick: () => l(e),
                                title: e,
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "flex items-center mr-4 mb-1",
                      children: [
                        (0, i.jsx)("span", {
                          className: "mr-2 text-black",
                          children: "Size:",
                        }),
                        (0, i.jsx)("div", {
                          className: "flex space-x-1",
                          children: y.map((e) =>
                            (0, i.jsx)(
                              "button",
                              {
                                className:
                                  "w-6 h-6 rounded flex items-center justify-center ".concat(
                                    n === e
                                      ? "bg-blue-500 text-white"
                                      : "bg-white hover:bg-gray-100",
                                  ),
                                onClick: () => c(e),
                                title: "".concat(e, "px"),
                                children: (0, i.jsx)("div", {
                                  className: "rounded-full ".concat(
                                    n === e && 2 === n
                                      ? "bg-white"
                                      : "bg-black",
                                  ),
                                  style: {
                                    width: "".concat(e / 2, "px"),
                                    height: "".concat(e / 2, "px"),
                                  },
                                }),
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, i.jsxs)("div", {
                      className: "flex space-x-2 mb-1",
                      children: [
                        (0, i.jsx)("button", {
                          className: "p-2 rounded bg-white hover:bg-gray-100",
                          onClick: w,
                          disabled: h <= 0,
                          title: "Undo",
                          children: (0, i.jsx)(d.tMu, {
                            className: h <= 0 ? "text-gray-400" : "text-black",
                          }),
                        }),
                        (0, i.jsx)("button", {
                          className: "p-2 rounded bg-white hover:bg-gray-100",
                          onClick: z,
                          title: "Clear",
                          children: (0, i.jsx)(d.qbC, {
                            className: "text-black",
                          }),
                        }),
                        (0, i.jsx)("button", {
                          className: "p-2 rounded bg-white hover:bg-gray-100",
                          onClick: P,
                          title: "Save",
                          children: (0, i.jsx)(d.dIn, {
                            className: "text-black",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            (0, i.jsx)("div", {
              className:
                "flex-1 overflow-auto flex justify-center items-center bg-gray-300 p-0.5 sm:p-4",
              children: (0, i.jsx)("canvas", {
                ref: e,
                className: "bg-white shadow-lg",
                onMouseDown: v,
                onMouseMove: N,
                onMouseUp: k,
                onMouseLeave: k,
                onTouchStart: v,
                onTouchMove: N,
                onTouchEnd: k,
              }),
            }),
            (0, i.jsx)("div", {
              className:
                "bg-gray-200 p-2 border-t border-gray-300 text-sm text-gray-600",
              children: (0, i.jsxs)("div", {
                className: "flex justify-between",
                children: [
                  (0, i.jsxs)("span", {
                    className: "text-black",
                    children: [
                      "Tool: ",
                      o.charAt(0).toUpperCase() + o.slice(1),
                    ],
                  }),
                  (0, i.jsxs)("span", {
                    className: "text-black",
                    children: ["Size: ", n, "px"],
                  }),
                  (0, i.jsxs)("span", {
                    className: "text-black truncate",
                    style: { maxWidth: "100px" },
                    children: ["Color: ", r],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      let T = (e) => {
        {
          let e = window.innerWidth;
          if (e <= 280) return { x: 0, y: 30 };
          if (e <= 375) return { x: 5, y: 35 };
          if (e <= 393) return { x: 8, y: 40 };
          if (e <= 414) return { x: 10, y: 40 };
          if (e <= 768) return { x: 20, y: 40 };
          if (e <= 834) return { x: 30, y: 40 };
        }
        switch (e) {
          case "folder":
            return { x: 120, y: 40 };
          case "gallery":
            return { x: 150, y: 60 };
          case "message":
            return { x: 180, y: 80 };
          case "settings":
            return { x: 210, y: 100 };
          case "spotify":
            return { x: 240, y: 120 };
          case "paint":
            return { x: 270, y: 140 };
          default:
            return { x: 100, y: 50 };
        }
      };
      function M(e) {
        let {
            title: t,
            isActive: s,
            onClose: r,
            onFocus: l,
            onMinimize: c,
            appType: o,
            mediaType: u,
            mediaName: m,
            onOpenApp: p,
            zIndex: f,
            onUpdatePlayingStatus: g,
            isMinimized: w,
          } = e,
          [v, S] = (0, a.useState)(!1),
          F = T(o),
          [M, L] = (0, a.useState)(F),
          [B, I] = (0, a.useState)(!1),
          [W, D] = (0, a.useState)(!1),
          [R, H] = (0, a.useState)(F),
          [A, q] = (0, a.useState)({
            width: "calc(100% - 40px)",
            height: "calc(100% - 100px)",
          }),
          O = (0, a.useRef)(null),
          Y = (0, y.m)(),
          G = (0, j.d)(M.x),
          K = (0, j.d)(M.y),
          [U, V] = (0, a.useState)(!1),
          [_, X] = (0, a.useState)(null);
        ((0, a.useEffect)(() => {
          let e = () => {
            let e = window.innerWidth,
              t = e < 768;
            (S(t), t && !B && I(!0), e <= 360 && !B && I(!0));
          };
          return (
            e(),
            window.addEventListener("resize", e),
            () => {
              window.removeEventListener("resize", e);
            }
          );
        }, [B]),
          (0, a.useEffect)(() => {
            m &&
              O.current &&
              setTimeout(() => {
                l();
              }, 100);
          }, [m, l]),
          (0, a.useEffect)(() => {
            s && O.current && O.current.focus();
          }, [s]),
          (0, a.useEffect)(() => {
            (G.set(M.x), K.set(M.y));
          }, [M, G, K]));
        let J = () => {
          if (B) (L(R), I(!1));
          else {
            var e, t;
            (H(M),
              q({
                width:
                  (null == (e = O.current) ? void 0 : e.style.width) ||
                  "calc(100% - 40px)",
                height:
                  (null == (t = O.current) ? void 0 : t.style.height) ||
                  "calc(100% - 100px)",
              }),
              L({ x: 0, y: 0 }),
              I(!0));
          }
        };
        return (0, i.jsxs)(n.P.div, {
          ref: O,
          className: "win10-window absolute shadow-win10",
          initial: { scale: 0.8, opacity: 0, y: 50 },
          animate: {
            scale: W ? 0.8 : 1,
            opacity: W || w ? 0 : 1,
            y: W ? window.innerHeight - 100 : 0,
            x: B || v ? 0 : M.x,
            width: B || v ? "100%" : A.width,
            height: B || v ? "calc(100% - var(--taskbar-height))" : A.height,
            borderRadius: B || v ? 0 : 4,
            top: B || v ? 0 : "auto",
            left: B || v ? 0 : "auto",
            zIndex: m && u ? 9999 : void 0 !== f ? f : s ? 30 : 20,
            pointerEvents: w ? "none" : "auto",
            position: w ? "absolute" : "relative",
            visibility: w ? "hidden" : "visible",
          },
          transition: { duration: 0.2 },
          style: {
            width: B || v ? "100%" : "calc(100% - 40px)",
            height:
              B || v
                ? "calc(100% - var(--taskbar-height))"
                : "calc(100% - 100px)",
            maxWidth: B || v ? "100%" : "900px",
            maxHeight: B || v ? "calc(100% - var(--taskbar-height))" : "600px",
            display: w ? "none" : "block",
          },
          onClick: l,
          tabIndex: 0,
          drag: !B && !v,
          dragControls: Y,
          dragListener: !1,
          dragElastic: 0,
          dragMomentum: !1,
          onDragEnd: (e) => {
            if (!B && e && e.point) {
              let t = "number" == typeof e.point.x ? e.point.x : M.x,
                s = "number" == typeof e.point.y ? e.point.y : M.y;
              L({
                x: Math.max(0, Math.min(t, window.innerWidth - 300)),
                y: Math.max(0, Math.min(s, window.innerHeight - 300)),
              });
            }
          },
          children: [
            (0, i.jsxs)("div", {
              onPointerDown: (e) => {
                B || v || Y.start(e);
              },
              onDoubleClick: v ? void 0 : J,
              className: "jsx-62661b8b8ed253d2 win10-title-bar select-none",
              children: [
                (0, i.jsxs)("div", {
                  className:
                    "jsx-62661b8b8ed253d2 text-xs sm:text-sm font-medium flex items-center",
                  children: [
                    (0, i.jsx)("span", {
                      className: "jsx-62661b8b8ed253d2 flex-shrink-0",
                      children: (function (e) {
                        switch (e) {
                          case "folder":
                          default:
                            return (0, i.jsx)(d.M1W, {
                              className: "text-base sm:text-lg text-yellow-500",
                            });
                          case "gallery":
                            return (0, i.jsx)(d.dkL, {
                              className: "text-base sm:text-lg text-blue-500",
                            });
                          case "message":
                            return (0, i.jsx)(h.fe, {
                              className: "text-base sm:text-lg text-pink-500",
                            });
                          case "settings":
                            return (0, i.jsx)(x.hyW, {
                              className: "text-base sm:text-lg text-gray-700",
                            });
                          case "spotify":
                            return (0, i.jsx)(d.geR, {
                              className: "text-base sm:text-lg text-green-500",
                            });
                          case "paint":
                            return (0, i.jsx)(d.IFh, {
                              className: "text-base sm:text-lg text-red-500",
                            });
                        }
                      })(o),
                    }),
                    (0, i.jsx)("span", {
                      className: "jsx-62661b8b8ed253d2 ml-2 truncate",
                      children: t,
                    }),
                  ],
                }),
                (0, i.jsxs)("div", {
                  className: "jsx-62661b8b8ed253d2 flex",
                  children: [
                    (0, i.jsx)("button", {
                      onClick: () => {
                        (D(!0),
                          setTimeout(() => {
                            (c(), D(!1));
                          }, 150));
                      },
                      className:
                        "jsx-62661b8b8ed253d2 p-1 sm:p-2 hover:bg-gray-200 focus:outline-none",
                      children: (0, i.jsx)(d.sp3, {
                        className: v ? "text-sm" : "text-xs",
                      }),
                    }),
                    (0, i.jsx)("button", {
                      onClick: J,
                      className:
                        "jsx-62661b8b8ed253d2 p-1 sm:p-2 hover:bg-gray-200 focus:outline-none",
                      children: B
                        ? (0, i.jsx)(d.GF8, {
                            className: v ? "text-sm" : "text-xs",
                          })
                        : (0, i.jsx)(d.U_c, {
                            className: v ? "text-sm" : "text-xs",
                          }),
                    }),
                    (0, i.jsx)("button", {
                      onClick: r,
                      className:
                        "jsx-62661b8b8ed253d2 p-1 sm:p-2 hover:bg-red-500 hover:text-white focus:outline-none",
                      children: (0, i.jsx)(d.QCr, {
                        className: v ? "text-sm" : "text-xs",
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, i.jsx)("div", {
              className:
                "jsx-62661b8b8ed253d2 h-[calc(100%-32px)] overflow-auto",
              children: (() => {
                switch (o) {
                  case "message":
                    return (0, i.jsx)(N, {});
                  case "gallery":
                    return (0, i.jsx)(k, {
                      initialMediaType: u,
                      initialMediaName: m,
                    });
                  case "folder":
                    return (0, i.jsx)(C, { onOpenApp: p });
                  case "settings":
                    return (0, i.jsx)(E, {});
                  case "spotify":
                    return (0, i.jsx)(z, {
                      initialMediaType: u,
                      initialMediaName: m,
                      isMinimized: w,
                      isActive: s,
                      onUpdatePlayingStatus: g,
                    });
                  case "paint":
                    return (0, i.jsx)(P, {});
                  default:
                    return (0, i.jsx)("div", {
                      className: "p-4",
                      children: "App not found",
                    });
                }
              })(),
            }),
            !B &&
              !v &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)("div", {
                    className:
                      "jsx-62661b8b8ed253d2 absolute bottom-0 right-0 w-4 h-4 cursor-se-resize",
                  }),
                  (0, i.jsx)("div", {
                    className:
                      "jsx-62661b8b8ed253d2 absolute bottom-0 left-0 w-4 h-4 cursor-sw-resize",
                  }),
                  (0, i.jsx)("div", {
                    className:
                      "jsx-62661b8b8ed253d2 absolute top-0 right-0 w-4 h-4 cursor-ne-resize",
                  }),
                ],
              }),
            (0, i.jsx)(b(), {
              id: "62661b8b8ed253d2",
              children:
                ".win10-window{background-color:#fff;-webkit-border-radius:4px;-moz-border-radius:4px;border-radius:4px;overflow:hidden}.win10-title-bar{background-color:#fff;display:-webkit-box;display:-webkit-flex;display:-moz-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-webkit-justify-content:space-between;-moz-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:center;-webkit-align-items:center;-moz-box-align:center;-ms-flex-align:center;align-items:center;height:32px;padding:0 8px;border-bottom:1px solid#e5e7eb}.shadow-win10{-webkit-box-shadow:0 4px 10px rgba(0,0,0,.1);-moz-box-shadow:0 4px 10px rgba(0,0,0,.1);box-shadow:0 4px 10px rgba(0,0,0,.1)}@media(max-width:640px){.win10-title-bar{height:36px;padding:0 6px}.win10-title-bar button{padding:6px;margin:0 1px}}",
            }),
          ],
        });
      }
      function L(e) {
        let { onComplete: t } = e,
          [s, r] = (0, a.useState)("shutdown"),
          [l, o] = (0, a.useState)(""),
          d = "I Love You!";
        return (
          (0, a.useEffect)(() => {
            let e = setTimeout(() => {
              r("black");
            }, 3e3);
            return () => clearTimeout(e);
          }, []),
          (0, a.useEffect)(() => {
            if ("black" === s) {
              let e = setTimeout(() => {
                r("message");
              }, 2e3);
              return () => clearTimeout(e);
            }
          }, [s]),
          (0, a.useEffect)(() => {
            if ("message" === s) {
              let e = 0,
                s = setInterval(() => {
                  e < d.length
                    ? (o(d.substring(0, e + 1)), e++)
                    : (clearInterval(s),
                      setTimeout(() => {
                        (r("complete"), t && t());
                      }, 3e3));
                }, 200);
              return () => clearInterval(s);
            }
          }, [s, t]),
          (0, i.jsx)(c.N, {
            children: (0, i.jsxs)(n.P.div, {
              className:
                "fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.5 },
              children: [
                "shutdown" === s &&
                  (0, i.jsxs)("div", {
                    className: "text-white flex flex-col items-center",
                    children: [
                      (0, i.jsx)("div", {
                        className:
                          "w-16 h-16 border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mb-8",
                      }),
                      (0, i.jsx)("p", {
                        className: "text-xl",
                        children: "Shutting down...",
                      }),
                    ],
                  }),
                "message" === s &&
                  (0, i.jsx)(n.P.div, {
                    className: "text-white",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 1 },
                    children: (0, i.jsxs)("h1", {
                      className: "text-5xl font-bold text-center",
                      children: [
                        l,
                        (0, i.jsx)("span", {
                          className:
                            "inline-block w-1 h-8 bg-white ml-1 animate-pulse",
                        }),
                      ],
                    }),
                  }),
              ],
            }),
          })
        );
      }
      function B(e) {
        let { onReturnToLockScreen: t } = e,
          [s, r] = (0, a.useState)(!1),
          [l, x] = (0, a.useState)(!1),
          [u, m] = (0, a.useState)([]),
          [g, b] = (0, a.useState)(null),
          [y, j] = (0, a.useState)({}),
          [w, v] = (0, a.useState)(10),
          [N, k] = (0, a.useState)([]),
          [S, C] = (0, a.useState)({}),
          [E, z] = (0, a.useState)({}),
          [F, P] = (0, a.useState)(!1),
          [T, B] = (0, a.useState)("Kinanthi"),
          [I, W] = (0, a.useState)(!1),
          [D, R] = (0, a.useState)(null);
        (0, a.useEffect)(() => {
          if (g) {
            let e = w + 1;
            (j({ ...y, [g]: e }), v(e));
          }
        }, [g]);
        let H = (e) => {
            if (u.includes(e))
              (N.includes(e) && k(N.filter((t) => t !== e)), b(e));
            else {
              m([...u, e]);
              let t = w + 1;
              (j({ ...y, [e]: t }), v(t), b(e));
            }
            (r(!1), x(!1));
          },
          A = (e, t, s) => {
            (t && C((s) => ({ ...s, [e]: t })),
              s && z((t) => ({ ...t, [e]: s })),
              u.includes(e) || m([...u, e]));
            let i = w + 10;
            (j((t) => ({ ...t, [e]: i })),
              v(i),
              N.includes(e) && k(N.filter((t) => t !== e)),
              setTimeout(() => {
                b(e);
              }, 50),
              r(!1),
              x(!1));
          },
          q = (e) => {
            (m(u.filter((t) => t !== e)), k(N.filter((t) => t !== e)));
            let t = { ...S },
              s = { ...E };
            (delete t[e],
              delete s[e],
              C(t),
              z(s),
              g === e && b(u.length > 1 ? u.filter((t) => t !== e)[0] : null));
          },
          O = (e) => {
            (k([...N, e]), g === e && b(null));
          },
          Y = (e) => {
            switch (e) {
              case "folder":
                return "File Explorer";
              case "gallery":
                return "Photo Gallery";
              case "message":
                return "Message";
              case "settings":
                return "Settings";
              case "spotify":
                return "Spotify";
              case "paint":
                return "Paint";
              default:
                return e;
            }
          },
          G = [
            {
              id: "message",
              name: "Message",
              icon: (0, i.jsx)(h.fe, {
                className:
                  "text-3xl galaxy-fold:text-3xl galaxy-s8:text-3xl iphone-se:text-3xl iphone-12-pro:text-4xl iphone-xr:text-4xl sm:text-5xl mb-2",
              }),
            },
            {
              id: "spotify",
              name: "Spotify",
              icon: (0, i.jsx)("div", {
                className:
                  "h-8 w-8 galaxy-fold:h-8 galaxy-fold:w-8 galaxy-s8:h-9 galaxy-s8:w-9 iphone-se:h-9 iphone-se:w-9 iphone-12-pro:h-10 iphone-12-pro:w-10 iphone-xr:h-10 iphone-xr:w-10 sm:h-12 sm:w-12 relative mb-2",
                children: (0, i.jsx)("img", {
                  src: "/images/iconspotify.png",
                  alt: "Spotify",
                  width: 48,
                  height: 48,
                  className: "object-contain",
                  unoptimized:!0,
                }),
              }),
            },
            {
              id: "gallery",
              name: "Gallery",
              icon: (0, i.jsx)(d.dkL, {
                className:
                  "text-3xl galaxy-fold:text-3xl galaxy-s8:text-3xl iphone-se:text-3xl iphone-12-pro:text-4xl iphone-xr:text-4xl sm:text-5xl mb-2",
              }),
            },
            {
              id: "paint",
              name: "Paint",
              icon: (0, i.jsx)(d.IFh, {
                className:
                  "text-3xl galaxy-fold:text-3xl galaxy-s8:text-3xl iphone-se:text-3xl iphone-12-pro:text-4xl iphone-xr:text-4xl sm:text-5xl mb-2",
              }),
            },
            {
              id: "folder",
              name: "Files",
              icon: (0, i.jsx)(d.M1W, {
                className:
                  "text-3xl galaxy-fold:text-3xl galaxy-s8:text-3xl iphone-se:text-3xl iphone-12-pro:text-4xl iphone-xr:text-4xl sm:text-5xl mb-2",
              }),
            },
          ];
        return (0, i.jsxs)(i.Fragment, {
          children: [
            F &&
              (0, i.jsx)(L, {
                onComplete: () => {
                  (P(!1), t && t());
                },
              }),
            (0, i.jsxs)("div", {
              className: "relative h-screen w-screen overflow-hidden",
              style: {
                backgroundImage: 'url("/images/wallpaperdesktop.png")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              },
              children: [
                (0, i.jsxs)("div", {
                  className: "absolute inset-0 bottom-[var(--taskbar-height)]",
                  children: [
                    (0, i.jsx)("div", {
                      className:
                        "absolute left-2 galaxy-fold:left-2 galaxy-s8:left-3 iphone-se:left-3 iphone-12-pro:left-4 iphone-xr:left-4 top-2 galaxy-fold:top-2 galaxy-s8:top-3 iphone-se:top-3 iphone-12-pro:top-4 iphone-xr:top-4 w-20 galaxy-fold:w-20 galaxy-s8:w-22 iphone-se:w-24 iphone-12-pro:w-26 iphone-xr:w-28 sm:w-32 h-full z-10",
                      children: G.map((e, t) =>
                        (0, i.jsxs)(
                          "div",
                          {
                            className: "win10-desktop-icon",
                            onClick: () => H(e.id),
                            style: {
                              top: "".concat(
                                t *
                                  (window.innerWidth < 360
                                    ? 90
                                    : window.innerWidth < 414
                                      ? 100
                                      : 110),
                                "px",
                              ),
                            },
                            children: [
                              e.icon,
                              (0, i.jsx)("span", {
                                className:
                                  "mt-1 galaxy-fold:mt-1 galaxy-s8:mt-1 iphone-se:mt-1 iphone-12-pro:mt-2 iphone-xr:mt-2 text-xs galaxy-fold:text-xs galaxy-s8:text-sm iphone-se:text-sm iphone-12-pro:text-sm iphone-xr:text-sm sm:text-base font-medium",
                                children: e.name,
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, i.jsx)("div", {
                      className: "absolute inset-0 overflow-hidden",
                      children: (0, i.jsx)(c.N, {
                        children: u.map((e) =>
                          (0, i.jsx)(
                            M,
                            {
                              title: Y(e),
                              isActive: g === e,
                              onClose: () => q(e),
                              onFocus: () => b(e),
                              onMinimize: () => O(e),
                              appType: e,
                              mediaType: S[e],
                              mediaName: E[e],
                              onOpenApp: A,
                              zIndex: y[e] || (g === e ? w : void 0),
                              onUpdatePlayingStatus:
                                "spotify" === e
                                  ? (e, t) => {
                                      (W(e), R(t));
                                    }
                                  : void 0,
                              isMinimized: N.includes(e),
                            },
                            e,
                          ),
                        ),
                      }),
                    }),
                  ],
                }),
                (0, i.jsx)(c.N, {
                  children:
                    s &&
                    (0, i.jsx)(f, {
                      onAppClick: H,
                      onPowerClick: () => {
                        (r(!1), P(!0));
                      },
                      username: T,
                    }),
                }),
                (0, i.jsx)(c.N, {
                  children:
                    l &&
                    (0, i.jsx)(n.P.div, {
                      className:
                        "absolute left-0 bottom-[var(--taskbar-height)] w-full sm:w-96 bg-win10-start-menu text-white shadow-xl z-40 overflow-hidden rounded-t-lg",
                      initial: { y: 300, opacity: 0 },
                      animate: { y: 0, opacity: 1 },
                      exit: { y: 300, opacity: 0 },
                      transition: { duration: 0.2 },
                      children: (0, i.jsxs)("div", {
                        className: "p-4",
                        children: [
                          (0, i.jsx)("div", {
                            className: "relative bg-white/10 rounded mb-4",
                            children: (0, i.jsx)("input", {
                              type: "text",
                              placeholder: "Type here to search",
                              className:
                                "w-full p-3 bg-transparent text-white border border-gray-600 rounded focus:outline-none focus:border-win10-blue",
                              autoFocus: !0,
                            }),
                          }),
                          (0, i.jsx)("div", {
                            className: "text-center text-gray-400 py-6",
                            children: (0, i.jsx)("p", {
                              children: "No search results",
                            }),
                          }),
                        ],
                      }),
                    }),
                }),
                (0, i.jsx)(p, {
                  onStartClick: () => {
                    (r(!s), l && x(!1));
                  },
                  onSearchClick: () => {
                    (x(!l), s && r(!1));
                  },
                  onAppClick: (e) => {
                    g === e
                      ? (k([...N, e]), b(null))
                      : (N.includes(e) && k(N.filter((t) => t !== e)), b(e));
                  },
                  activeApps: u,
                  spotifyPlaying: I,
                  currentSongInfo: D,
                }),
              ],
            }),
          ],
        });
      }
      function I() {
        let [e, t] = (0, a.useState)(!0),
          [s, r] = (0, a.useState)(!0);
        return ((0, a.useEffect)(() => {
          let e = setTimeout(() => {
            r(!1);
          }, 1e3);
          return () => clearTimeout(e);
        }, []),
        s)
          ? (0, i.jsx)("div", {
              className:
                "h-screen w-screen bg-black flex items-center justify-center",
              children: (0, i.jsxs)(n.P.div, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.5 },
                className: "text-white text-center",
                children: [
                  (0, i.jsx)("div", {
                    className: "mb-4",
                    children: (0, i.jsxs)("svg", {
                      className: "animate-spin h-10 w-10 text-white mx-auto",
                      xmlns: "http://www.w3.org/2000/svg",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      children: [
                        (0, i.jsx)("circle", {
                          className: "opacity-25",
                          cx: "12",
                          cy: "12",
                          r: "10",
                          stroke: "currentColor",
                          strokeWidth: "4",
                        }),
                        (0, i.jsx)("path", {
                          className: "opacity-75",
                          fill: "currentColor",
                          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z",
                        }),
                      ],
                    }),
                  }),
                  (0, i.jsx)("p", {
                    className: "text-sm",
                    children: "Windows 10 Birthday Edition",
                  }),
                  (0, i.jsx)("p", {
                    className: "text-xs mt-2",
                    children: "Starting up...",
                  }),
                ],
              }),
            })
          : (0, i.jsx)("main", {
              className: "relative h-screen w-screen overflow-hidden",
              children: (0, i.jsx)(c.N, {
                mode: "wait",
                children: e
                  ? (0, i.jsx)(
                      n.P.div,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        exit: { opacity: 0 },
                        transition: { duration: 0.5 },
                        className: "absolute inset-0",
                        children: (0, i.jsx)(m, {
                          onUnlock: () => {
                            t(!1);
                          },
                        }),
                      },
                      "lockscreen",
                    )
                  : (0, i.jsx)(
                      n.P.div,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { duration: 0.5 },
                        className: "absolute inset-0",
                        children: (0, i.jsx)(B, {
                          onReturnToLockScreen: () => {
                            t(!0);
                          },
                        }),
                      },
                      "desktop",
                    ),
              }),
            });
      }
    },
    7676: (e, t, s) => {
      Promise.resolve().then(s.bind(s, 1718));
    },
  },
  (e) => {
    var t = (t) => e((e.s = t));
    (e.O(0, [479, 512, 206, 672, 711, 87, 339, 441, 684, 358], () => t(7676)),
      (_N_E = e.O()));
  },
]);
