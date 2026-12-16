"""Buraco negro · estilo 104 (pôster suíço). v2: texto automático a cada ~1,3 s, 15 planos, mais movimento. Receitas: 00-Sistema/01-Bin/poster104.py"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "00-Sistema", "01-Bin"))
from poster104 import Poster
s = Poster(__file__); p = s.p

s.plano(0, "abertura", figura="astronauta.png", gira=-2)                                                    # um buraco negro não suga nada
s.plano(p(1, "ele", d=-.13), "retangulo", entra="empurrao", card="m87.png", gigante="espaço", grade=True)  # ele só dobra o espaço
s.plano(p(2, "se", d=-.08), "planetas", topo="terra.png", base="sol.png", sai="soco")                      # se o sol virasse um buraco negro
s.plano(p(2, "a", d=-.08), "orbita", orbita="terra.png", fonte_txt="fonte: NASA")                          # a terra seguiria na mesma órbita
s.plano(p(3, "o", d=-.07), "pedestal", silhueta="silhueta.png")                                            # o perigo é chegar perto
s.plano(p(3, "seu", d=-.07), "circulo", entra="empurrao", figura="astronauta.png", extra="espaguete.png", estica=1.9, vel_estica=1.25,
        x=620, y=1500, w=480, cx=430, ty=480, nota=["ESP. 07", "espaguetificação"], fonte_txt="fonte: NASA")  # seu corpo vira espaguete
s.plano(p(4, "e", d=-.08), "hud", figura="relogio.png", gigante="tempo", gira=-6)                         # e o tempo quase para
s.plano(p(5, "a", d=-.07), "circulo", figura="einstein.png", selo="RELATIVIDADE GERAL", enfeite=False, nota=["VH-1915", "ARCH / 04"],
        ty=360, w=880, fonte_txt="Einstein, relatividade geral (1915)")                                    # a teoria de einstein
s.plano(p(5, "já", d=-.06), "gigante", palavra="1915")                                                     # já previa isso em 1915
s.plano(p(5, "e", d=-.07), "hud", figura="m87.png", hud="M87*", linhas=["10 · 04", "2019"], w=1150, y=1220, gira=9, entra_fig="fade",
        blend="screen", filtro="grayscale(1) contrast(1.6) brightness(1.15)", fonte_txt="fonte: Event Horizon Telescope / ESO")  # a primeira foto… 2019
s.plano(p(6, "e", d=-.06), "gigante", palavra="coragem", figura="capacete.png")                            # e você, teria coragem…
s.plano(p(7, "meu", d=-.06), "cta", entra="empurrao")                                                      # meu nome é well machado
s.plano(p(7, "e", n=2, d=-.05), "gigante", palavra="evoluir")                                                  # se você gosta de evoluir e aprender
s.plano(p(7, "me", d=-.06), "marca")                                                                      # me segue… todo dia algo novo
s.plano(22.55, "assinatura")
s.salvar(fim=24.6)
