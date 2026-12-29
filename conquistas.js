/* As Quatro Vontades · conquistas.
   Cada linha: id · capítulo · condição · [nome PT, o que aconteceu PT] · [nome EN, o que aconteceu EN].
   A condição lê o que os capítulos JÁ gravam no navegador (aqv_estado); nenhum capítulo precisa mudar.
   Para mudar um texto, mude só o que está entre aspas. O id nunca muda: é ele que fica guardado. */
(() => {
  const L = [];
  const c = (cap, id, se, pt, en) => L.push({ cap, id, se, pt, en });
  const esc = (k) => (k && k.escolhas) || {};

  // I · Aheryn
  c(1, 'c1-pedra', (e) => !!e.cap1.pedra, ['A pedra debaixo da tábua', 'Aheryn achou a pedra azul e a levou da cabana.'], ['The stone under the board', 'Aheryn found the blue stone and took it from the cabin.']);
  c(1, 'c1-culpa', (e) => esc(e.cap1).culpa === 'assumir', ['Quem mentiu por Nuuk', 'Aheryn tomou para si a culpa, diante de Gromm.'], ['The one who lied for Nuuk', 'Aheryn took the blame on himself, in front of Gromm.']);
  c(1, 'c1-escuro', (e) => esc(e.cap1).mente === 'cedo', ['Escuro como uma pedra', 'Os caçadores passaram pela crista sem ver Aheryn.'], ['Dark as a stone', 'The hunters crossed the ridge without seeing Aheryn.']);
  c(1, 'c1-garoto', (e) => e.cap1.cacadores === 'fome', ['Cinco pinguins', 'Aheryn deu comida ao caçador mais novo.'], ['Five penguins', 'Aheryn gave food to the youngest hunter.']);
  c(1, 'c1-gelo', (e) => e.cap1.venceu === true, ['O gelo obedeceu', 'O gelo chegou antes do primeiro Tacet.'], ['The ice obeyed', 'The ice came before the first Tacet did.']);

  // II · Laura
  c(2, 'c2-aula', (e) => !!e.cap2.aula && e.cap2.aula.venceu === 'laura', ['Sorte não sabe a balança', 'Laura venceu Justine na aula da Mestra Hadasa.'], ['Luck doesn’t know the balance', 'Laura beat Justine in Mistress Hadasa’s class.']);
  c(2, 'c2-limpo', (e) => !!e.cap2.duelo && e.cap2.duelo.resultado === 'limpo', ['Ele nunca me acerta', 'Laura venceu Simon no laranjal sem levar um golpe.'], ['He never hits me', 'Laura beat Simon in the orangery without taking a hit.']);
  c(2, 'c2-deixou', (e) => !!e.cap2.duelo && e.cap2.duelo.resultado === 'deixou', ['Escorreguei', 'Laura baixou a espada e deixou Simon ganhar.'], ['I slipped', 'Laura lowered her sword and let Simon win.']);
  c(2, 'c2-ronda', (e) => !!e.cap2.esconderijo && e.cap2.visto === false, ['É só o escuro', 'A ronda passou por Laura e Simon sem ver os dois.'], ['It’s only the dark', 'The watch walked past Laura and Simon without seeing them.']);
  c(2, 'c2-lenco', (e) => !!e.cap2.justine && e.cap2.justine.lenco === 'guardar', ['Um J no canto', 'Laura guardou o lenço de Justine.'], ['A J in the corner', 'Laura kept Justine’s handkerchief.']);

  // III · O Cavaleiro
  c(3, 'c3-segredo', (e) => !!e.cap3, ['Isso fica entre nós', 'Um cavaleiro ensinou uma menina a segurar a espada.'], ['This stays between us', 'A knight taught a girl to hold a sword.']);
  c(3, 'c3-firme', (e) => (e.cap3.correcoes || 0) >= 3 && !e.cap3.quedas, ['Os pés bem plantados', 'A menina não deixou a espada cair nenhuma vez.'], ['Feet well planted', 'The girl never let the sword fall.']);

  // IV · Laus
  c(4, 'c4-lamina', (e) => e.cap4.titulo === 'lamina', ['Lâmina', 'Laura venceu a final do Torneio sem tomar nenhum golpe.'], ['Blade', 'Laura won the Tournament final without taking a single blow.']);
  c(4, 'c4-escribas', (e) => !!e.cap4.escrita && e.cap4.escrita.acertos >= 4, ['Quatro respostas', 'Laura acertou tudo na prova dos escribas.'], ['Four answers', 'Laura got everything right in the scribes’ test.']);
  c(4, 'c4-cinza', (e) => !!e.cap4.cavalgada && !!e.cap4.cavalgada.venceuMarkus, ['O tempo do Azarão', 'Laura e o Cinza bateram o tempo de Markus.'], ['The Underdog’s time', 'Laura and Cinza beat Markus’s time.']);
  c(4, 'c4-justine', (e) => !!e.cap4.beijoJustine, ['A Juíza escuta', 'Laura e Justine se beijaram no oratório.'], ['The Judge is listening', 'Laura and Justine kissed in the oratory.']);
  c(4, 'c4-markus', (e) => e.cap4.noite === 'markus', ['Sem chuva, sem elmo', 'Laura e Markus combinaram uma revanche.'], ['No rain, no helmet', 'Laura and Markus agreed on a rematch.']);
  c(4, 'c4-mae', (e) => e.cap4.noite === 'ficar', ['Quatro mentiras', 'Na noite da vitória, Laura ficou no quarto, e a mãe veio.'], ['Four lies', 'On the night of her victory, Laura stayed in her room, and her mother came.']);

  // V · Aheryn
  c(5, 'c5-dois', (e) => !!e.cap5.shaaViva, ['Shaa ficar', 'Aheryn salvou a mãe e a cria.'], ['Shaa stay', 'Aheryn saved the mother and the child.']);
  c(5, 'c5-um', (e) => e.cap5.parto === 'crianca', ['Um coração', 'Aheryn segurou o coração da cria e deixou o de Shaa.'], ['One heart', 'Aheryn held the child’s heart and let Shaa’s go.']);
  c(5, 'c5-tukk', (e) => !!e.cap5.salvouTukk, ['O que pesa um cavalo', 'Aheryn arrastou Tukk para fora da linha durante o eclipse.'], ['What a horse weighs', 'Aheryn dragged Tukk out of the line during the eclipse.']);
  c(5, 'c5-tk', (e) => !!e.cap5.estalou, ['Tk', 'As crianças da Pira deram um nome a Aheryn.'], ['Tk', 'The children of the Pyre gave Aheryn a name.']);
  c(5, 'c5-hino', (e) => !!e.cap5.rastro && !!e.cap5.rastro.cantou, ['A canção inteira', 'Aheryn cantou enquanto levava os Tacets para longe da Pira.'], ['The whole song', 'Aheryn sang as he led the Tacets away from the Pyre.']);
  c(5, 'c5-odre', (e) => e.cap5.odre === 'derramar', ['A areia bebeu', 'Aheryn derramou o vinho para poder pensar.'], ['The sand drank it', 'Aheryn poured out the wine so that he could think.']);

  // VI · Kronk
  c(6, 'c6-ikk', (e) => e.cap6.partilhou === 'tudo', ['Ikk beber depois', 'Aos onze, Kronk deu a carne toda a Ikk.'], ['Ikk drink after', 'At eleven, Kronk gave Ikk all of his meat.']);
  c(6, 'c6-goelas', (e) => !!e.cap6.batalha && e.cap6.batalha.mortos > 0 && e.cap6.batalha.quedas === 0, ['Ninguém segurar Kronk', 'Kronk atravessou as Goelas sem cair nenhuma vez.'], ['Nobody hold Kronk', 'Kronk crossed the Gullets without falling once.']);
  c(6, 'c6-posto', (e) => !!e.cap6.posto && e.cap6.visto === 0, ['Barriga rente na areia', 'Kronk chegou ao posto de Redom sem ser visto.'], ['Belly low to sand', 'Kronk reached Redom’s post without being seen.']);
  c(6, 'c6-agua', (e) => e.cap6.agua === 'boa', ['Frio. Molhado.', 'Kronk achou água boa para a Pira.'], ['Cold. Wet.', 'Kronk found good water for the Pyre.']);
  c(6, 'c6-olhar', (e) => e.cap6.rangido === 'olhar', ['Olhar até parar', 'Kronk ficou com o Rangido até o fim.'], ['Look until it stop', 'Kronk stayed with the Creak until the end.']);
  c(6, 'c6-acabar', (e) => e.cap6.rangido === 'acabar', ['Maça boa', 'Kronk não deixou o Rangido levantar.'], ['Good club', 'Kronk did not let the Creak get up.']);

  // VII · A Madrinha
  c(7, 'c7-casas', (e) => !!e.cap7.tregua && e.cap7.tregua.chefes >= 3, ['A marca das três casas', 'A Madrinha pôs a Orla inteira na mesma folha.'], ['The mark of all three houses', 'The Godmother put the whole Shore on one page.']);
  c(7, 'c7-ideia', (e) => (e.cap7.alvos || []).length === 3 && e.cap7.alvos.every((a) => a.resultado === 'cheia'), ['A ideia foi deles', 'Em três noites, a Madrinha convenceu todos os que procurou.'], ['It was their idea', 'In three nights, the Godmother persuaded everyone she went after.']);
  c(7, 'c7-rosto', (e) => { const p = Object.values(e.cap7.piscadas || {}); return p.length >= 3 && p.every(Boolean); }, ['Nenhuma escama', 'O rosto emprestado da Madrinha nunca escorregou.'], ['Not one scale', 'The Godmother’s borrowed face never slipped.']);
  c(7, 'c7-nhale', (e) => esc(e.cap7).rosto === 'nhale', ['O mar devolveu um', 'Nhalé levou um dos escolhidos de volta para a Orla.'], ['The sea gave one back', 'Nhalé carried one of the chosen back to the Shore.']);

  // VIII · Laura
  c(8, 'c8-rosto', (e) => e.cap8.desmascarou === 'certo', ['O rosto escorrega', 'Laura achou a Madrinha na fila dos servos.'], ['The face slips', 'Laura found the Godmother in the line of servants.']);
  c(8, 'c8-chao', (e) => !!e.cap8.presagio, ['Três batidas e um silêncio', 'Laura ouviu o bronze na areia antes de ele chegar.'], ['Three beats and a silence', 'Laura heard the bronze in the sand before it came.']);
  c(8, 'c8-inocentes', (e) => (e.cap8.inocentes || []).length === 0, ['Sem inocentes', 'Laura não condenou nenhum inocente na marcha.'], ['No innocents', 'Laura condemned no innocent on the march.']);
  c(8, 'c8-duelo', (e) => !!e.cap8.kronk && !e.cap8.kronk.pulou && !e.cap8.kronk.derrotas, ['A pé eu leio melhor', 'Laura derrubou o Grakh grande na primeira tentativa.'], ['On foot I read better', 'Laura brought down the big Grakh on the first try.']);
  c(8, 'c8-pao', (e) => e.cap8.pao === 'partir', ['A metade maior', 'Laura partiu o pão com Simon mais uma vez.'], ['The bigger half', 'Laura broke bread with Simon one more time.']);

  // IX · Aheryn
  c(9, 'c9-onda', (e) => !!e.cap9.kaimana && !!e.cap9.kaimana.onda, ['As irmãs vão querer gelo', 'Kaimana ergueu o mar por Aheryn.'], ['The sisters will want ice', 'Kaimana raised the sea for Aheryn.']);
  c(9, 'c9-duna', (e) => !!e.cap9.jogos && !!e.cap9.jogos.compasso && !e.cap9.jogos.compasso.vistos, ['A uma duna de distância', 'Aheryn seguiu os Tacets, e nenhum deles o viu.'], ['One dune behind', 'Aheryn followed the Tacets, and not one of them saw him.']);
  c(9, 'c9-mortos', (e) => !!e.cap9.jogos && !!e.cap9.jogos.campo && e.cap9.jogos.campo.certas >= 2, ['Ler os mortos', 'Aheryn descobriu, pelos corpos, de que lado os Tacets lutaram.'], ['Reading the dead', 'Aheryn learned from the bodies which side the Tacets had fought on.']);
  c(9, 'c9-recado', (e) => !!e.cap9.recadoHessa, ['Igual guardar cheiro', 'Aheryn ouviu o recado de Hessa pela boca de Kronk.'], ['Same as keep smell', 'Aheryn heard Hessa’s message from Kronk’s mouth.']);

  // X · Kronk
  c(10, 'c10-ikk', (e) => !!e.cap10.romance, ['Ikk chegar mais perto', 'Kronk pôs a mão nas costas de Ikk enquanto ela dormia.'], ['Ikk come closer', 'Kronk put his hand on Ikk’s back while she slept.']);
  c(10, 'c10-praca', (e) => (e.cap10.mortos || []).length === 0, ['Cem passos', 'Todos os Grakh saíram vivos da praça dos Tacets.'], ['A hundred paces', 'Every Grakh left the Tacets’ square alive.']);
  c(10, 'c10-gup', (e) => e.cap10.casca === 'gup', ['Gup achar', 'Kronk deixou Gup caçar com o próprio nariz.'], ['Gup find', 'Kronk let Gup hunt with his own nose.']);
  c(10, 'c10-hessa', (e) => e.cap10.hessaSer === 'dizer', ['Hessa ser mão que dar', 'Kronk achou a palavra que faltou dizer a Hessa.'], ['Hessa be giving hand', 'Kronk found the word he never got to say to Hessa.']);
  c(10, 'c10-gromm', (e) => /^vivo/.test(String(e.cap10.gromm || '')), ['Gromm lembrar pequenino', 'O que Aheryn disse a Gromm, no Capítulo I, salvou a vida dele.'], ['Gromm remember little one', 'What Aheryn told Gromm in Chapter I saved his life.']);

  // XI · Rêghos
  c(11, 'c11-vela', (e) => (e.cap11.gameOvers || 0) === 0, ['A vela acesa', 'Rêghos chegou ao templo sem perder a chama de Laura.'], ['The candle still lit', 'Rêghos reached the temple without losing Laura’s flame.']);
  c(11, 'c11-nomes', (e) => esc(e.cap11).D2 === 'disciplina', ['Cada nome', 'Laura escreveu os mortos do Último Gole pelo nome.'], ['Every name', 'Laura wrote down the dead of the Last Swallow by name.']);
  c(11, 'c11-carta', (e) => e.cap11.carta === 'honra', ['Vinte e uma', 'Laura abriu a carta da mãe.'], ['Twenty-one', 'Laura opened her mother’s letter.']);
  c(11, 'c11-desceu', (e) => e.cap11.desceu === true, ['Apenas um cavaleiro', 'Rêghos desceu até Laura.'], ['Only a knight', 'Rêghos went down to Laura.']);
  c(11, 'c11-porta', (e) => e.cap11.desceu === false, ['A porta fechada', 'Rêghos não desceu até Laura.'], ['The closed door', 'Rêghos did not go down to Laura.']);

  // Livro I · atravessam capítulos
  c(0, 'l1-sinal', (e) => !!e.cap2 && !!e.cap4 && !!e.cap2.sinalNoEscuro && e.cap4.sinalSimon === 'sinal', ['Mais uma rodada', 'Laura bateu dois dedos no peito por Simon, no escuro e na chuva.'], ['One more round', 'Laura tapped two fingers on her chest for Simon, in the dark and in the rain.']);
  c(0, 'l1-fim', (e) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].every((n) => !!e['cap' + n]), ['Livro I', 'Você terminou os onze capítulos.'], ['Book I', 'You finished all eleven chapters.']);

  window.AQV_CONQUISTAS = L;
})();
