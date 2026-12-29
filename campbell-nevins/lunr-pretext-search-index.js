var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "campbell-nevins-2",
  "level": "1",
  "url": "campbell-nevins-2.html",
  "type": "Front Matter",
  "number": "",
  "title": "Front Matter",
  "body": "  Peter S. Campbell Department of Mathematics University of Bristol, UK The first author would also like to acknowledge the support of the Centre de Recherches en Mathématiques (CRM) while at the University of Ottawa.  Monica Nevins Department of Mathematics and Statistics University of Ottawa  Received by the editors August 15, 2005; revised August 9, 2007. Published in Canadian Journal of Mathematics, Volume 62 (1), 2010, pages 34 51, doi:10.4153\/CJM-2010-003-5.   20G25  20G05    principal series representations  branching rules  maximal compact subgroups  representations of p-adic groups   This research is supported by grants from NSERC and from the Faculty of Science of the University of Ottawa.       We decompose the restriction of ramified principal series representations of the -adic group to its maximal compact subgroup . Its decomposition is dependent on the degree of ramification of the inducing characters and can be characterized in terms of filtrations of the Iwahori subgroup in . We establish several irreducibility results and illustrate the decomposition with some examples.   "
},
{
  "id": "sec-introduction",
  "level": "1",
  "url": "sec-introduction.html",
  "type": "Section",
  "number": "1",
  "title": "Introduction",
  "body": " Introduction  The complex representations of -adic algebraic groups are of great interest, both in their own right and in what they can reveal through the Langlands program in number theory. The representation theory of -adic groups also often mirrors the theory for real Lie groups, and it is especially interesting to see how analogous results will develop.  To this end, one goal is to examine the finer structure of representations by considering their restrictions to compact open subgroups. The theory of types promises that one can classify representations in the Bernstein decomposition by identifying, among certain representations of compact open subgroups, which ones they contain. In contrast, in the theory of real Lie groups, the maximal compact subgroups have a crucial role, encoding as they do all the topology of the group, and one classifies irreducible unitary representations by classifying the irreducible Harish-Chandra modules. Our interest is to explore the extent to which information about the representations of the -adic group resides in the maximal compact subgroup.  Representations of compact subgroups of -adic groups are very tangible at a number of levels. First, the representations of sufficiently small (exponentiable) compact open subgroups can all be constructed using Kirillov theory, as shown by Howe . Secondly, each compact open subgroup is pro-finite and consequently its representation theory is largely determined by the representation theory of Lie groups over finite local rings. Finally, any admissible representation of a -adic group decomposes with finite multiplicity upon restriction to a compact open subgroup and so one can expect to recover information about the original representation by examining these constituents.  That said, the maximal compact subgroups are not exponentiable so Howe's theory does not apply. Furthermore the representation theory of Lie groups over local rings is just beginning to see significant progress (see, for example, ). Therefore one objective of this study is to provide some interchange between the representation theories of -adic groups and of Lie groups over local rings.  Let be a -adic field (that is, a local non-archimedean field) and denote by its integer ring. In this paper we consider the group and let be a maximal compact subgroup. In , the authors considered unramified principal series representations and showed how their restriction to decomposed as per the double cosets in of smaller compact open subgroups (defined in ). In , the added assumption that the inducing character was trivial on the compact part of the torus implied that every double coset supported an intertwining operator of the representation, an assumption we relax here.  This paper is organized as follows. In we set our notation and recall some necessary results from . The key calculation for determining the decomposition is the determination of the double cosets in which support intertwining operators for the restricted principal series representation; this is the main result in . We go on to consider questions of irreducibility in and conclude with several examples to illustrate these decompositions in .  The question of parameterizing double cosets of the upper triangular subgroup in , and more generally of the subgroups in , has been visited and solved by several authors with various goals in mind. In the goal was to look at which Bruhat decompositions would be independent of the characteristic of the residue field; the answer was that only has this property. This implies, in particular, that the decomposition of principal series is essentially independent of for (see ) but will depend on the properties of the residue field in all other cases.  Several authors have considered related questions on the decomposition of representations of -adic groups upon restriction to a maximal compact subgroup. These include the work of Silberger on  , Nevins on  , and Bader and Onn on the Grassmann representation of . Paskunas proved that every irreducible supercuspidal representation of has a unique Bushnell Kutzko type appearing as a multiplicity component of the restriction to the maximal compact subgroup  . Gregory Hill has also constructed classes of representations of  ; a key part of his results was the determination of the double cosets of the subgroups in .  "
},
{
  "id": "sec-notation",
  "level": "1",
  "url": "sec-notation.html",
  "type": "Section",
  "number": "2",
  "title": "Notation and Background",
  "body": " Notation and Background   Let be a local non-archimedean field of residual characteristic . Let denote the number of elements in the residue field of . We assume throughout that and . Denote the integer ring of by and the maximal ideal of by . Choose a uniformizer and normalize the discrete valuation on so that . Define and for .  Let and let . Write for the diagonal torus in and for the upper triangular Borel subgroup. Write and for their intersections with .    Principal Series and Posets  Let be a character, not necessarily unitary, of the torus and extend it trivially over the subgroup . Then the (normalized) induced representation is a principal series representation of . We consider its restriction to . Writing and , we have that , since is a good maximal compact subgroup. The principal series representation is called ramified if . The unramified case was considered in .  Given a ramified character of , we may write it as for characters . Recall that the conductor of a character of is the least such that ; thus we make the convention that if and only if .  The use of normalized induction implies that for any in the Weyl group of , so we may reorder the characters in a convenient way. Moreover, if is a character of and , then It follows that we may assume that and that Then and we may furthermore assume that . Define . We will assume throughout that , so in particular and .  Let and note that . Then is a poset with if for all . Define the subposet . Then for any , their greatest common descendant exists and is unique. It is defined as the maximal element of the set and is given explicitly by for and . For example, if and , then .  Given , we define a subgroup by Then if and only if .  Let denote the -th principal congruence subgroup of , that is, the normal subgroup of consisting of all those matrices which are equivalent to the identity matrix modulo . Then for all we have .   Subrepresentations  Let be the restriction to of a character of , with the above conventions. Then, in particular, . If , then we can extend to a character of , denoted or simply if there is no possibility of confusion. Namely, given , we define . One verifies directly that this is multiplicative exactly when and .    For each , set .    We have from that if and if exactly one of or is zero. The representation is naturally a subrepresentation of . In fact, it is contained in the subspace of -fixed vectors of , a space which itself can be identified with , where . Consequently, one may also view as a representation of the finite group .  Note that if and only if . In fact, we can say slightly more.    Let and set . Then .    Since , we immediately have . The opposite inclusion follows because is the subgroup generated by and .    Now consider the quotient This quotient can be identified with a summand of . These summands are the building blocks of the decomposition of that we wish to study, so let us refine our description of .  Let . If , define for each the triple If , then only consider and if , then only consider . Set . Then for all such that , there is some such that .  Further, let and for each non-empty set . Thus defines a poset of subrepresentations of with the property that, for all such that , if for any , then . The argument of therefore applies to give the following result in the Grothendieck group of .    For any we have where denotes the equivalence class of in the Grothendieck group of .    Since the are essentially induced representations of finite groups, the dimension of the space of intertwining operators between and is equal to , where As an immediate corollary of the above theorem we therefore have an effective means of determining the number of intertwining operators between the various quotients .    Let . Then the dimension of the space of intertwining operators between and is        Distinguished Double Coset Representatives of  We recall the parametrization of representatives for the double coset space as given in .  Let . Given , define by for each .    For any , set with the following exceptions:     Next, for set . Then we define and   Now identify with a set of representatives in chosen so that they contain the representatives corresponding to for all , and so that the representative of the zero element of has valuation . Set , and for set . With these conventions, define In other words, in this latter case, any two elements represent the same element of if and only if .    Let . Enumerate the elements of as where is the transposition and is the longest element. Define a subset of as     The following theorem is proved in .    Let . A complete set of distinct double coset representatives of is , where for we define as follows.                                     "
},
{
  "id": "subsec-principal-series-posets-2",
  "level": "2",
  "url": "sec-notation.html#subsec-principal-series-posets-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "ramified "
},
{
  "id": "subsec-principal-series-posets-3",
  "level": "2",
  "url": "sec-notation.html#subsec-principal-series-posets-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "conductor "
},
{
  "id": "def-U-c",
  "level": "2",
  "url": "sec-notation.html#def-U-c",
  "type": "Definition",
  "number": "2.1",
  "title": "",
  "body": "  For each , set .   "
},
{
  "id": "lem-intersection",
  "level": "2",
  "url": "sec-notation.html#lem-intersection",
  "type": "Lemma",
  "number": "2.2",
  "title": "",
  "body": "  Let and set . Then .    Since , we immediately have . The opposite inclusion follows because is the subgroup generated by and .   "
},
{
  "id": "thm-grothendieck",
  "level": "2",
  "url": "sec-notation.html#thm-grothendieck",
  "type": "Theorem",
  "number": "2.3",
  "title": "",
  "body": "  For any we have where denotes the equivalence class of in the Grothendieck group of .   "
},
{
  "id": "cor-intertwining-V",
  "level": "2",
  "url": "sec-notation.html#cor-intertwining-V",
  "type": "Corollary",
  "number": "2.4",
  "title": "",
  "body": "  Let . Then the dimension of the space of intertwining operators between and is    "
},
{
  "id": "def-T-cd",
  "level": "2",
  "url": "sec-notation.html#def-T-cd",
  "type": "Definition",
  "number": "2.5",
  "title": "",
  "body": "  For any , set with the following exceptions:    "
},
{
  "id": "def-W-cd",
  "level": "2",
  "url": "sec-notation.html#def-W-cd",
  "type": "Definition",
  "number": "2.6",
  "title": "",
  "body": "  Let . Enumerate the elements of as where is the transposition and is the longest element. Define a subset of as    "
},
{
  "id": "prop-coset-reps",
  "level": "2",
  "url": "sec-notation.html#prop-coset-reps",
  "type": "Proposition",
  "number": "2.7",
  "title": "",
  "body": "  Let . A complete set of distinct double coset representatives of is , where for we define as follows.                                   "
},
{
  "id": "sec-double-cosets",
  "level": "1",
  "url": "sec-double-cosets.html",
  "type": "Section",
  "number": "3",
  "title": "Determination of the Set of Double Cosets Supporting Intertwining Operators",
  "body": " Determination of the Set of Double Cosets Supporting Intertwining Operators  To understand the space of intertwining operators of the finite-dimensional representations given in , we construct bases for the spaces . That is, for any we must identify among the double cosets enumerated in those which support intertwining operators of with . Denote the subset of these cosets by , and write . (Note that in the case that , which we continue to exclude, and there is nothing to show.)  If , then define .    Let , with as before. Then a set of representatives for double cosets in supporting elements of is where the subsets are defined as follows.    is the set of all with and such that one of the following holds:    and ;     , , and one of the following holds:    and ,     and ,     and and ;        and and the same conditions (a), (b), (c) with replaced by ;        is the set of all such that      is the set of all such that      for all other and for any .       Let us first show that none of the cosets represented by elements of can support intertwining operators. Choose an element such that . Set and . These are elements of and for any . One verifies that , , and , but that . Consequently none of these representatives are in .  From now on, let us adopt the notational convention that if , then , , and . So would have , and so forth. Moreover, given a coset representative and a pair of elements and such that , we will call a coset pair .  Suppose now that are a coset pair for the representative . We determine directly that the matrix coefficients of and satisfy with the remaining coefficients given by This allows us to compare with   It follows that whenever and , then , and so . Conversely, when these inequalities are not satisfied, and additionally , then we can use the relations above to construct a coset pair on which the characters do not agree. This proves part (ii); the proof of part (iii) is analogous and is omitted.  To prove part (i) of the theorem, suppose and let be a coset pair such that . To simplify notation, set . One calculates directly that the matrix coefficients of and satisfy the relation and all other matrix coefficients are determined by the equations together with , and . Note that in this case, as opposed to the one for above, although any solution (with coefficients in ) of gives a pair of matrices satisfying the relation , it must be additionally verified that and are invertible in .  Now, given a coset pair , we have while Hence these characters agree whenever and , proving part (i)(1).  Now suppose and are both less than . Choose a pair of minimum valuation satisfying . Set and set . These are easily seen to define a coset pair . Since , we have and it follows that .  There are exactly two cases left to consider: when and , or when and . Comparing and , and noting that , we deduce the following.   If and , then if and only if for all coset pairs .    If and , then if and only if for all coset pairs .     Consider case (A), that is, assume that and . If , then we are done; otherwise, the term with least valuation on the left-hand side of is . Comparing with the right-hand side, we deduce where It follows that if , then by (A) above. Restating this condition in the three cases , , and yields the conditions described in part (i)(2)(a,b,c) of the theorem.  Conversely, suppose and set . Choose a term of least possible valuation on the right-hand side of ; set its coefficient (either or , for some ) to be if and otherwise. Then set the remaining coefficients of the right-hand side of equal to zero and solve for , which is now necessarily in . Take and solve for the remaining coefficients. This results in a coset pair such that , so by (A) we conclude , as required.  A similar argument establishes condition (i)(3) of the Theorem, following case (B) above.    Let us conclude this section by deriving some consequences of . The first, which is immediate, is a convenient restatement of the theorem in a special case. Note that when , we have simply     Set for . The space of intertwining operators of with itself has a basis parametrized by , where    is the set of all such that , and one of conditions (a), (b), or (c) is met:    ; or     and and:    , or     and , or     and ; or        , and the same conditions (a), (b), (c), with replaced by , are satisfied;        ;     ;     .       Our second corollary will be relevant for the purposes of calculating in .    Suppose that with and . Then .    Recall that we have identified elements of with a set of representatives in in such a way that if and , then . It now easily follows that . Furthermore, it is clear that the list of constraints on elements of in can only become less constrictive as or increases.    In particular, it makes sense to ask, for a given distinguished double coset representative , whether there exist for which .    The double cosets which support self-intertwining operators of for some , are represented by , where    ;     ;     ;     .     Moreover, up to identifying and whenever and have the same image in for , sufficiently large, these elements all represent distinct cosets.    This follows from by allowing to grow without bound.    "
},
{
  "id": "thm-supporting-cosets",
  "level": "2",
  "url": "sec-double-cosets.html#thm-supporting-cosets",
  "type": "Theorem",
  "number": "3.1",
  "title": "",
  "body": "  Let , with as before. Then a set of representatives for double cosets in supporting elements of is where the subsets are defined as follows.    is the set of all with and such that one of the following holds:    and ;     , , and one of the following holds:    and ,     and ,     and and ;        and and the same conditions (a), (b), (c) with replaced by ;        is the set of all such that      is the set of all such that      for all other and for any .       Let us first show that none of the cosets represented by elements of can support intertwining operators. Choose an element such that . Set and . These are elements of and for any . One verifies that , , and , but that . Consequently none of these representatives are in .  From now on, let us adopt the notational convention that if , then , , and . So would have , and so forth. Moreover, given a coset representative and a pair of elements and such that , we will call a coset pair .  Suppose now that are a coset pair for the representative . We determine directly that the matrix coefficients of and satisfy with the remaining coefficients given by This allows us to compare with   It follows that whenever and , then , and so . Conversely, when these inequalities are not satisfied, and additionally , then we can use the relations above to construct a coset pair on which the characters do not agree. This proves part (ii); the proof of part (iii) is analogous and is omitted.  To prove part (i) of the theorem, suppose and let be a coset pair such that . To simplify notation, set . One calculates directly that the matrix coefficients of and satisfy the relation and all other matrix coefficients are determined by the equations together with , and . Note that in this case, as opposed to the one for above, although any solution (with coefficients in ) of gives a pair of matrices satisfying the relation , it must be additionally verified that and are invertible in .  Now, given a coset pair , we have while Hence these characters agree whenever and , proving part (i)(1).  Now suppose and are both less than . Choose a pair of minimum valuation satisfying . Set and set . These are easily seen to define a coset pair . Since , we have and it follows that .  There are exactly two cases left to consider: when and , or when and . Comparing and , and noting that , we deduce the following.   If and , then if and only if for all coset pairs .    If and , then if and only if for all coset pairs .     Consider case (A), that is, assume that and . If , then we are done; otherwise, the term with least valuation on the left-hand side of is . Comparing with the right-hand side, we deduce where It follows that if , then by (A) above. Restating this condition in the three cases , , and yields the conditions described in part (i)(2)(a,b,c) of the theorem.  Conversely, suppose and set . Choose a term of least possible valuation on the right-hand side of ; set its coefficient (either or , for some ) to be if and otherwise. Then set the remaining coefficients of the right-hand side of equal to zero and solve for , which is now necessarily in . Take and solve for the remaining coefficients. This results in a coset pair such that , so by (A) we conclude , as required.  A similar argument establishes condition (i)(3) of the Theorem, following case (B) above.   "
},
{
  "id": "cor-self-intertwining-n",
  "level": "2",
  "url": "sec-double-cosets.html#cor-self-intertwining-n",
  "type": "Corollary",
  "number": "3.2",
  "title": "",
  "body": "  Set for . The space of intertwining operators of with itself has a basis parametrized by , where    is the set of all such that , and one of conditions (a), (b), or (c) is met:    ; or     and and:    , or     and , or     and ; or        , and the same conditions (a), (b), (c), with replaced by , are satisfied;        ;     ;     .      "
},
{
  "id": "cor-monotone",
  "level": "2",
  "url": "sec-double-cosets.html#cor-monotone",
  "type": "Corollary",
  "number": "3.3",
  "title": "",
  "body": "  Suppose that with and . Then .    Recall that we have identified elements of with a set of representatives in in such a way that if and , then . It now easily follows that . Furthermore, it is clear that the list of constraints on elements of in can only become less constrictive as or increases.   "
},
{
  "id": "thm-self-intertwining",
  "level": "2",
  "url": "sec-double-cosets.html#thm-self-intertwining",
  "type": "Theorem",
  "number": "3.4",
  "title": "",
  "body": "  The double cosets which support self-intertwining operators of for some , are represented by , where    ;     ;     ;     .     Moreover, up to identifying and whenever and have the same image in for , sufficiently large, these elements all represent distinct cosets.    This follows from by allowing to grow without bound.   "
},
{
  "id": "sec-irreducibility",
  "level": "1",
  "url": "sec-irreducibility.html",
  "type": "Section",
  "number": "4",
  "title": "Irreducibility",
  "body": " Irreducibility  The results of the preceding section allow us to restate in terms of the sets . That is, for any , we have   The irreducibility of is known from Howe's work . In this section, we demonstrate that this extends to many, but not all, of the quotients which are extremal in the sense that they have few immediate descendants in the poset .  We retain the notation of the previous sections and begin with a lemma.    Let . Then if .    Note that . Without loss of generality, assume . Then , so from we deduce Hence although consists of -fixed vectors, no subrepresentation of does, so they cannot intertwine.      For each with , the -module is irreducible.    Set . If , then ; otherwise, is a singleton corresponding to the triple . By and induction, it thus suffices to show that .  If , then , so . If , then and , so again , regardless of the value of . Thus .  Now let , so one of (i)(1), (2), or (3) applies. If it were (2), then and imply that and , so neither case (a) nor case (c) could apply, since . Were case (b) to apply, then would imply that and so , which is not greater than or equal to , a contradiction. We similarly deduce that case (3) cannot apply. This leaves case (1), which consists of the elements with , and , each of which support an intertwining operator. For each such , we have , so in fact . The desired conclusion follows.       is irreducible for each and .    We first consider the case that with . Then is a singleton corresponding to . Hence and it suffices to show that .  First note that since and , and that both are at most , we have for each .  Next note that consists of the single element . Since , there is a unique distinguished double coset of the form ; it is clearly in . We claim that this is the only element of . Namely, let . Since , it must be true that , so necessarily . If furthermore , then by the same reasoning. Hence for all such , as claimed.  We next claim that . Namely, given , since , we see that all of the conditions set out in (i) are unchanged in passing from the pair to the pair . Hence .  This shows, for the case , that is a singleton, from which we deduce the irreducibility of .  When , we have instead corresponding to . We have , and neither of the cases (i)(2) nor (i)(3) of can apply. It thus follows easily that in this case as well.       is irreducible for each and .    Suppose first that and , and that . Then and with the corresponding triples , , and . We compute the alternating sum as a sum of differences by defining Thus we have . We use to denote either of the pairs or , for ease of notation.  Suppose first that . Then comparing the constraints on and in (ii) for and , we see that necessarily and Since by hypothesis, , so these inequalities simplify to . This constraint on the pair is independent of the value of , so if and only if . Hence these cosets contribute nothing to the overall sum .  Now suppose that . Then (iii) implies that ; but this bound is at most , since . Similarly, and together imply that , regardless of the value of . All other conditions on being unchanged in passing from to , we deduce that . Hence none of these cosets appear in either or .  Finally, consider distinguished coset representatives of the form . First note that , and , since . Considering which of these are in , we deduce that these triples give rise to coset representatives in and of them in .  Suppose now that . Since , we have and so it follows that . Similarly, if , then implies that , so . Hence for all we have .  So suppose . We first note that if falls under any of the conditions (2)(a), (2)(c), (3)(a), or (3)(c) of , then the inequality implies . Consequently, this condition is unchanged in passing from to and so . Similarly, if falls under condition (3)(b), then so ; again we deduce . So none of these occur in either or .  On the other hand, if falls under condition (2)(b) for the pair , then it fails (2)(b) for the pair exactly when , , , and . Hence, noting also that this condition is independent of the choice of , all such lie in both and .  We deduce that , so the quotient is indeed irreducible.  The case for follows by an analogous argument, where we interchange the roles of and throughout.  It only remains to show the case where and . In this case, with , so we have , , and . Define and as above. Since for all , for any , and since cases (i)(2) and (i)(3) cannot occur, the analysis is much simplified from the above. We readily see that , whereas . Thus we conclude again in this case that is irreducible.      If , then the quotient is the unique irreducible module of maximal dimension in .    We recall that , and that is irreducible by . Set ; then we have whenever . Thus, for , we have by that However, it now follows that the complement of in has dimension , which is strictly less than whenever .    The strict inequalities in are necessary as the following proposition shows.       Let with . Then     Let with . Then        To prove part (i), let with and . Then , corresponding to the triple . We first compute . For ease of notation, set .  It is easy to see that if , whereas .  Of the elements in , only gives rise to a representative in , and then exactly one, which we shall denote .  For each , we have and . Since and , we deduce that if , then necessarily and , a contradiction. Similarly, does not depend on the value of . Hence .  So suppose . It does not fall under case (i)(1) of , since this case is independent of ; nor can case (i)(3) occur, since . In cases (i)(2)(a) and (c), the right-hand side can depend on the value of if and only if , contradicting the hypotheses. In case (i)(2)(b), which holds only if , we must have that or else the right-hand side is less than . It follows that the right-hand side depends on the value of exactly when and ; in each of these cases and .  We conclude that when  A simpler analysis, which we consequently omit, allows us to further deduce that and so , and this has the value stated in the proposition.  When , we have instead and , and . Since neither (i)(2) nor (i)(3) of can apply, and for all choices of and for all , we readily conclude that . Hence the quotient is irreducible in this case.  To prove part (ii), let with . Then with corresponding triple . Reasoning as above, we deduce readily that whenever and that .  Set . Note that and each of these has . These triples thus give rise to only one coset in , namely that represented by .  Of those , one sees as above that . For such a triple , if , then it falls under case (i)(3)(b) of and we deduce as above that and . These conditions further imply that meaning each such triple gives rise to a unique double coset.  We conclude that It is readily verified that , and so . Counting the double cosets in the expression above yields part (ii) of the proposition.    "
},
{
  "id": "lem-c3-differ",
  "level": "2",
  "url": "sec-irreducibility.html#lem-c3-differ",
  "type": "Lemma",
  "number": "4.1",
  "title": "",
  "body": "  Let . Then if .    Note that . Without loss of generality, assume . Then , so from we deduce Hence although consists of -fixed vectors, no subrepresentation of does, so they cannot intertwine.   "
},
{
  "id": "thm-irred-MNn",
  "level": "2",
  "url": "sec-irreducibility.html#thm-irred-MNn",
  "type": "Theorem",
  "number": "4.2",
  "title": "",
  "body": "  For each with , the -module is irreducible.    Set . If , then ; otherwise, is a singleton corresponding to the triple . By and induction, it thus suffices to show that .  If , then , so . If , then and , so again , regardless of the value of . Thus .  Now let , so one of (i)(1), (2), or (3) applies. If it were (2), then and imply that and , so neither case (a) nor case (c) could apply, since . Were case (b) to apply, then would imply that and so , which is not greater than or equal to , a contradiction. We similarly deduce that case (3) cannot apply. This leaves case (1), which consists of the elements with , and , each of which support an intertwining operator. For each such , we have , so in fact . The desired conclusion follows.   "
},
{
  "id": "thm-irred-mn",
  "level": "2",
  "url": "sec-irreducibility.html#thm-irred-mn",
  "type": "Theorem",
  "number": "4.3",
  "title": "",
  "body": "   is irreducible for each and .    We first consider the case that with . Then is a singleton corresponding to . Hence and it suffices to show that .  First note that since and , and that both are at most , we have for each .  Next note that consists of the single element . Since , there is a unique distinguished double coset of the form ; it is clearly in . We claim that this is the only element of . Namely, let . Since , it must be true that , so necessarily . If furthermore , then by the same reasoning. Hence for all such , as claimed.  We next claim that . Namely, given , since , we see that all of the conditions set out in (i) are unchanged in passing from the pair to the pair . Hence .  This shows, for the case , that is a singleton, from which we deduce the irreducibility of .  When , we have instead corresponding to . We have , and neither of the cases (i)(2) nor (i)(3) of can apply. It thus follows easily that in this case as well.   "
},
{
  "id": "thm-irred-mnmax",
  "level": "2",
  "url": "sec-irreducibility.html#thm-irred-mnmax",
  "type": "Theorem",
  "number": "4.4",
  "title": "",
  "body": "   is irreducible for each and .    Suppose first that and , and that . Then and with the corresponding triples , , and . We compute the alternating sum as a sum of differences by defining Thus we have . We use to denote either of the pairs or , for ease of notation.  Suppose first that . Then comparing the constraints on and in (ii) for and , we see that necessarily and Since by hypothesis, , so these inequalities simplify to . This constraint on the pair is independent of the value of , so if and only if . Hence these cosets contribute nothing to the overall sum .  Now suppose that . Then (iii) implies that ; but this bound is at most , since . Similarly, and together imply that , regardless of the value of . All other conditions on being unchanged in passing from to , we deduce that . Hence none of these cosets appear in either or .  Finally, consider distinguished coset representatives of the form . First note that , and , since . Considering which of these are in , we deduce that these triples give rise to coset representatives in and of them in .  Suppose now that . Since , we have and so it follows that . Similarly, if , then implies that , so . Hence for all we have .  So suppose . We first note that if falls under any of the conditions (2)(a), (2)(c), (3)(a), or (3)(c) of , then the inequality implies . Consequently, this condition is unchanged in passing from to and so . Similarly, if falls under condition (3)(b), then so ; again we deduce . So none of these occur in either or .  On the other hand, if falls under condition (2)(b) for the pair , then it fails (2)(b) for the pair exactly when , , , and . Hence, noting also that this condition is independent of the choice of , all such lie in both and .  We deduce that , so the quotient is indeed irreducible.  The case for follows by an analogous argument, where we interchange the roles of and throughout.  It only remains to show the case where and . In this case, with , so we have , , and . Define and as above. Since for all , for any , and since cases (i)(2) and (i)(3) cannot occur, the analysis is much simplified from the above. We readily see that , whereas . Thus we conclude again in this case that is irreducible.   "
},
{
  "id": "cor-max-dimension",
  "level": "2",
  "url": "sec-irreducibility.html#cor-max-dimension",
  "type": "Corollary",
  "number": "4.5",
  "title": "",
  "body": "  If , then the quotient is the unique irreducible module of maximal dimension in .    We recall that , and that is irreducible by . Set ; then we have whenever . Thus, for , we have by that However, it now follows that the complement of in has dimension , which is strictly less than whenever .   "
},
{
  "id": "prop-reducible",
  "level": "2",
  "url": "sec-irreducibility.html#prop-reducible",
  "type": "Proposition",
  "number": "4.6",
  "title": "",
  "body": "     Let with . Then     Let with . Then        To prove part (i), let with and . Then , corresponding to the triple . We first compute . For ease of notation, set .  It is easy to see that if , whereas .  Of the elements in , only gives rise to a representative in , and then exactly one, which we shall denote .  For each , we have and . Since and , we deduce that if , then necessarily and , a contradiction. Similarly, does not depend on the value of . Hence .  So suppose . It does not fall under case (i)(1) of , since this case is independent of ; nor can case (i)(3) occur, since . In cases (i)(2)(a) and (c), the right-hand side can depend on the value of if and only if , contradicting the hypotheses. In case (i)(2)(b), which holds only if , we must have that or else the right-hand side is less than . It follows that the right-hand side depends on the value of exactly when and ; in each of these cases and .  We conclude that when  A simpler analysis, which we consequently omit, allows us to further deduce that and so , and this has the value stated in the proposition.  When , we have instead and , and . Since neither (i)(2) nor (i)(3) of can apply, and for all choices of and for all , we readily conclude that . Hence the quotient is irreducible in this case.  To prove part (ii), let with . Then with corresponding triple . Reasoning as above, we deduce readily that whenever and that .  Set . Note that and each of these has . These triples thus give rise to only one coset in , namely that represented by .  Of those , one sees as above that . For such a triple , if , then it falls under case (i)(3)(b) of and we deduce as above that and . These conditions further imply that meaning each such triple gives rise to a unique double coset.  We conclude that It is readily verified that , and so . Counting the double cosets in the expression above yields part (ii) of the proposition.   "
},
{
  "id": "sec-examples",
  "level": "1",
  "url": "sec-examples.html",
  "type": "Section",
  "number": "5",
  "title": "Examples",
  "body": " Examples  We conclude the paper with two examples meant to illustrate the results in .   Suppose that and let us consider the decomposition of under . The values of are calculated using and , with several values identified by , , and and . The remaining computations were implemented in GAP and the results are represented schematically in , as follows.  Each triple in corresponds to the induced representation , and the number beneath it is the value of . The arrows imply the partial order on ; hence the set of all components of the diagram below and including may be identified with the whole of . For reference, we list in the dimensions of the quotients occuring in . These are calculated using . We abbreviate .   reveals several typical features of the -representations . For example, we note that while many are irreducible, several are not. Besides those identified by , for which the number of intertwining operators grows at most linearly with , there exist components such as , for which the number of intertwining operators is a polynomial function of . Such components occur more frequently in as increases, since they come into existence only when is a polynomial in , that is, when .    Reducibility of for with and .   Hasse diagram of the triples from (4,4,4) down to (2,2,2), each marked with I(V_c, V_c).                            (4,4,4)  1  (3,4,4)  1  (4,3,4)  1  (2,4,4)  3  (3,3,4)  q-1  (4,2,4)  3  (2,3,4)  1  (3,3,3)  1  (3,2,4)  1  (2,3,3)  2  (2,2,4)  1  (3,2,3)  2  (2,2,3)  1  (2,2,2)  1        Dimensions of for with and .      Quotient  Dimension                                      Consider a character for which and . describes a portion of the restriction to of , namely, the subrepresentations for which . In terms of triples, this implies that we consider the elements for which . Again, the number of intertwining operators between each pair of quotients is determined by .  This example illustrates a phenomenon not present in . There are two pairs of isomorphic irreducible representations: (indicated by in ) and one of the two inequivalent irreducible summands of is isomorphic to exactly one of the irreducible summands of (indicated by in ). By , such pairs of isomorphic irreducible summands, for distinct triples , can occur only when .  The dimensions of the representations in are given in . We have again abbreviated . We conjecture that in fact decomposes as a sum of distinct irreducible summands, each of dimension equal to that of , , and . This would be consistent with the remaining irreducible summand in having dimension equal to that of and .    Reducibility of and equivalences between for with and .   Hasse diagram of the triples with c1 + c2 + c3 at most 9, each marked with I(V_c, V_c).                         (1,4,4)  2\\;\\dagger  (2,3,4)  q-2\\;\\dagger  (3,3,3)  1  (3,2,4)  1  (1,3,4)  1\\;\\ast  (2,3,3)  1  (2,2,4)  1\\;\\ast  (3,2,3)  2  (1,3,3)  2  (2,2,3)  1  (1,2,3)  1  (2,2,2)  1  (1,2,2)  1        Dimensions of for with and .      Quotient  Dimension                                         "
},
{
  "id": "ex-M2-N2",
  "level": "2",
  "url": "sec-examples.html#ex-M2-N2",
  "type": "Example",
  "number": "5.1",
  "title": "",
  "body": " Suppose that and let us consider the decomposition of under . The values of are calculated using and , with several values identified by , , and and . The remaining computations were implemented in GAP and the results are represented schematically in , as follows.  Each triple in corresponds to the induced representation , and the number beneath it is the value of . The arrows imply the partial order on ; hence the set of all components of the diagram below and including may be identified with the whole of . For reference, we list in the dimensions of the quotients occuring in . These are calculated using . We abbreviate .   reveals several typical features of the -representations . For example, we note that while many are irreducible, several are not. Besides those identified by , for which the number of intertwining operators grows at most linearly with , there exist components such as , for which the number of intertwining operators is a polynomial function of . Such components occur more frequently in as increases, since they come into existence only when is a polynomial in , that is, when .  "
},
{
  "id": "fig-M2-N2",
  "level": "2",
  "url": "sec-examples.html#fig-M2-N2",
  "type": "Figure",
  "number": "5.1",
  "title": "",
  "body": " Reducibility of for with and .   Hasse diagram of the triples from (4,4,4) down to (2,2,2), each marked with I(V_c, V_c).                            (4,4,4)  1  (3,4,4)  1  (4,3,4)  1  (2,4,4)  3  (3,3,4)  q-1  (4,2,4)  3  (2,3,4)  1  (3,3,3)  1  (3,2,4)  1  (2,3,3)  2  (2,2,4)  1  (3,2,3)  2  (2,2,3)  1  (2,2,2)  1      "
},
{
  "id": "tab-dims-M2-N2",
  "level": "2",
  "url": "sec-examples.html#tab-dims-M2-N2",
  "type": "Table",
  "number": "5.2",
  "title": "Dimensions of <span class=\"process-math\">\\(V_\\vc\\)<\/span> for <span class=\"process-math\">\\(V_\\chi\\)<\/span> with <span class=\"process-math\">\\(M = 2\\)<\/span> and <span class=\"process-math\">\\(N = 2\\text{.}\\)<\/span>",
  "body": " Dimensions of for with and .      Quotient  Dimension                                    "
},
{
  "id": "ex-M1-N2",
  "level": "2",
  "url": "sec-examples.html#ex-M1-N2",
  "type": "Example",
  "number": "5.2",
  "title": "",
  "body": " Consider a character for which and . describes a portion of the restriction to of , namely, the subrepresentations for which . In terms of triples, this implies that we consider the elements for which . Again, the number of intertwining operators between each pair of quotients is determined by .  This example illustrates a phenomenon not present in . There are two pairs of isomorphic irreducible representations: (indicated by in ) and one of the two inequivalent irreducible summands of is isomorphic to exactly one of the irreducible summands of (indicated by in ). By , such pairs of isomorphic irreducible summands, for distinct triples , can occur only when .  The dimensions of the representations in are given in . We have again abbreviated . We conjecture that in fact decomposes as a sum of distinct irreducible summands, each of dimension equal to that of , , and . This would be consistent with the remaining irreducible summand in having dimension equal to that of and .  "
},
{
  "id": "fig-M1-N2",
  "level": "2",
  "url": "sec-examples.html#fig-M1-N2",
  "type": "Figure",
  "number": "5.3",
  "title": "",
  "body": " Reducibility of and equivalences between for with and .   Hasse diagram of the triples with c1 + c2 + c3 at most 9, each marked with I(V_c, V_c).                         (1,4,4)  2\\;\\dagger  (2,3,4)  q-2\\;\\dagger  (3,3,3)  1  (3,2,4)  1  (1,3,4)  1\\;\\ast  (2,3,3)  1  (2,2,4)  1\\;\\ast  (3,2,3)  2  (1,3,3)  2  (2,2,3)  1  (1,2,3)  1  (2,2,2)  1  (1,2,2)  1      "
},
{
  "id": "tab-dims-M1-N2",
  "level": "2",
  "url": "sec-examples.html#tab-dims-M1-N2",
  "type": "Table",
  "number": "5.4",
  "title": "Dimensions of <span class=\"process-math\">\\(V_\\vc\\)<\/span> for <span class=\"process-math\">\\(V_\\chi\\)<\/span> with <span class=\"process-math\">\\(M = 1\\)<\/span> and <span class=\"process-math\">\\(N = 2\\text{.}\\)<\/span>",
  "body": " Dimensions of for with and .      Quotient  Dimension                                        "
},
{
  "id": "references",
  "level": "1",
  "url": "references.html",
  "type": "References",
  "number": "",
  "title": "References",
  "body": " References  U. Bader and U. Onn, On some geometric representations of . arXiv:math\/0404408v1.  P. S. Campbell and M. Nevins, Branching rules for unramified principal series representations of over a -adic field . J. Algebra  321 2009 , no. 9, 2422 2444. doi:10.1016\/j.jalgebra.2009.01.013   The GAP Group, GAP Groups, Algorithms, and Programming . Version 4.4, 2004. http:\/\/www.gap-system.org .  G. Hill, On the nilpotent representations of . Manuscripta Math.  82 1994 , no. 3-4, 293 311. doi:10.1007\/BF02567703   R. E. Howe, On the principal series of over -adic fields . Trans. Amer. Math. Soc.  177 1973 , 275 286. doi:10.2307\/1996596   R. E. Howe, Kirillov theory for compact -adic groups . Pacific J. Math.  73 1977 , no. 2, 365 381.  G. Lusztig, Representations of reductive groups over finite rings . Represent. Theory  8 2004 , 1 14. doi:10.1090\/S1088-4165-04-00232-8   M. Nevins, Branching rules for principal series representations of over a -adic field . Canad. J. Math.  57 2005 , no. 3, 648 672.  U. Onn, A. Prasad, and L. Vaserstein, A note on Bruhat decomposition of over local principal ideal rings . Comm. Algebra  34 2006 , no. 11, 4119 4130. doi:10.1080\/00927870600876250   V. Paskunas, Unicity of types for supercuspidal representations of . Proc. London Math. Soc.  91 2005 , no. 3, 623 654. doi:10.1112\/S0024611505015340   A. J. Silberger, Irreducible representations of a maximal compact subgroup of over the -adics . Math. Ann.  229 1977 , no. 1, 1 12. doi:10.1007\/BF01420533   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
