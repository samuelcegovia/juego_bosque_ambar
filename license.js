// Bosque Ámbar · Copyright (C) 2026 Samuel A. Cegovia C.
// SPDX-License-Identifier: GPL-3.0-only
// Licencia: GNU GPLv3 + término adicional de atribución §7(b) → ver licence
// ===================================================================
// MÓDULO DE LICENCIA (100% independiente del juego)
// -------------------------------------------------------------------
// · Añade el aviso legal al pie de la pantalla principal (#credit).
// · Modal "Licencia y créditos" con pestañas Resumen / Texto completo.
// · Botón discreto en la pausa para consultarla sin salir del juego.
// · Descarga del archivo 'licence' con el texto íntegro.
// · NO toca ninguna variable, función ni estado del juego: solo DOM.
// · Con el modal abierto, Esc lo cierra y los atajos del juego quedan
//   BLOQUEADOS (listener en fase de CAPTURA + stopPropagation, el mismo
//   patrón que usa el Editor de Video en app.js).
// · Si algo fallara aquí, el juego sigue funcionando con normalidad.
// ===================================================================
(function () {
'use strict';

const REPO = 'https://github.com/samuelcegovia/juego_bosque_ambar';
const MAIL = 'samuel.cegovia@gmail.com';
const ATTR = '«Proyecto Original creado por Samuel A. Cegovia C.»';

// -------------------------------------------------------------------
// TEXTO ÍNTEGRO DE LA LICENCIA (idéntico al archivo 'licence' del repo).
// Se embebe aquí para que el modal funcione SIEMPRE: servidor, GitHub
// Pages o incluso abriendo index.html con file:// sin conexión.
// -------------------------------------------------------------------
const LICENSE_TEXT = `Bosque Ámbar — juego 3D de mundo abierto (HTML + three.js + WebAudio)
Copyright (C) 2026 Samuel A. Cegovia C.
Contacto / Contact: samuel.cegovia@gmail.com
Repositorio oficial / Official repository:
https://github.com/samuelcegovia/juego_bosque_ambar

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, version 3 of the License.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.

===================================================================
ADDITIONAL TERMS — GNU GPLv3, Section 7(b)
TÉRMINOS ADICIONALES — GNU GPLv3, Sección 7(b)
===================================================================

[EN] Pursuant to section 7(b) of the GNU GPLv3, the following author
attribution notice must be preserved in all copies, modified versions
and derivative works of this Program, both in the source code and in
the Appropriate Legal Notices displayed by the work (for example, an
"About" dialog):

"Proyecto Original creado por Samuel A. Cegovia C."

Contact: samuel.cegovia@gmail.com

[ES] Conforme a la sección 7(b) de la GNU GPLv3, el siguiente aviso de
atribución de autoría debe conservarse en todas las copias, versiones
modificadas y proyectos derivados de este Programa, tanto en el código
fuente como en los Avisos Legales Apropiados que muestre la obra (por
ejemplo, un diálogo «Acerca de» / «About»):

«Proyecto Original creado por Samuel A. Cegovia C.»

Contacto: samuel.cegovia@gmail.com

These additional terms are permitted by section 7(b) and apply to the
whole Program. All other rights and obligations are governed by the
GNU GPLv3 text below.

Estos términos adicionales están permitidos por la sección 7(b) y
aplican a todo el Programa. El resto de derechos y obligaciones se
rigen por el texto de la GNU GPLv3 que figura a continuación.

===================================================================
GNU GENERAL PUBLIC LICENSE
Version 3, 29 June 2007
===================================================================

Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
Everyone is permitted to copy and distribute verbatim copies
of this license document, but changing it is not allowed.

Preamble

The GNU General Public License is a free, copyleft license for
software and other kinds of works.

The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

The precise terms and conditions for copying, distribution and
modification follow.

TERMS AND CONDITIONS

0. Definitions.

"This License" refers to version 3 of the GNU General Public License.

"Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

"The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

A "covered work" means either the unmodified Program or a work based
on the Program.

To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

1. Source Code.

The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

The Corresponding Source for a work in source code form is that
same work.

2. Basic Permissions.

All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

3. Protecting Users' Legal Rights From Anti-Circumvention Law.

No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

4. Conveying Verbatim Copies.

You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

5. Conveying Modified Source Versions.

You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

a) The work must carry prominent notices stating that you modified
it, and giving a relevant date.

b) The work must carry prominent notices stating that it is
released under this License and any conditions added under section
7.  This requirement modifies the requirement in section 4 to
"keep intact all notices".

c) You must license the entire work, as a whole, under this
License to anyone who comes into possession of a copy.  This
License will therefore apply, along with any applicable section 7
additional terms, to the whole of the work, and all its parts,
regardless of how they are packaged.  This License gives no
permission to license the work in any other way, but it does not
invalidate such permission if you have separately received it.

d) If the work has interactive user interfaces, each must display
Appropriate Legal Notices; however, if the Program has interactive
interfaces that do not display Appropriate Legal Notices, your
work need not make them do so.

A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright is not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

6. Conveying Non-Source Forms.

You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

a) Convey the object code in, or embodied in, a physical product
(including a physical distribution medium), accompanied by the
Corresponding Source fixed on a durable physical medium
customarily used for software interchange.

b) Convey the object code in, or embodied in, a physical product
(including a physical distribution medium), accompanied by a
written offer, valid for at least three years and valid for as
long as you offer spare parts or customer support for that product
model, to give anyone who possesses the object code either (1) a
copy of the Corresponding Source for all the software in the
product that is covered by this License, on a durable physical
medium customarily used for software interchange, for a price no
more than your reasonable cost of physically performing this
conveying of source, or (2) access to copy the
Corresponding Source from a network server at no charge.

c) Convey individual copies of the object code with a copy of the
written offer to provide the Corresponding Source.  This
alternative is allowed only occasionally and noncommercially, and
only if you received the object code with such an offer, in accord
with subsection 6b.

d) Convey the object code by offering access from a designated
place (gratis or for a charge), and offer equivalent access to the
Corresponding Source in the same way through the same place at no
further charge.  You need not require recipients to copy the
Corresponding Source along with the object code.  If the place to
copy the object code is a network server, the Corresponding Source
may be on a different server (operated by you or a third party)
that supports equivalent copying facilities, provided you maintain
clear directions next to the object code saying where to find the
Corresponding Source.  Regardless of what server hosts the
Corresponding Source, you remain obligated to ensure that it is
available for as long as needed to satisfy these requirements.

e) Convey the object code using peer-to-peer transmission, provided
you inform other peers where the object code and Corresponding
Source of the work are being offered to the general public at no
charge under subsection 6d.

A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or expected use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

"Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

7. Additional Terms.

"Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

a) Disclaiming warranty or limiting liability differently from the
terms of sections 15 and 16 of this License; or

b) Requiring preservation of specified reasonable legal notices or
author attributions in that material or in the Appropriate Legal
Notices displayed by works containing it; or

c) Prohibiting misrepresentation of the origin of that material, or
requiring that modified versions of such material be marked in
reasonable ways as different from the original version; or

d) Limiting the use for publicity purposes of names of licensors or
authors of the material; or

e) Declining to grant rights under trademark law for use of some
trade names, trademarks, or service marks; or

f) Requiring indemnification of licensors and authors of that
material by anyone who conveys the material (or modified versions of
it) with contractual assumptions of liability to the recipient, for
any liability that these contractual assumptions directly impose on
those licensors and authors.

All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

8. Termination.

You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

9. Acceptance Not Required for Having Copies.

You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

10. Automatic Licensing of Downstream Recipients.

Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

11. Patents.

A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

12. No Surrender of Others' Freedom.

If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

13. Use with the GNU Affero General Public License.

Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

14. Revised Versions of this License.

The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or questions.

Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

15. Disclaimer of Warranty.

THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

16. Limitation of Liability.

IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

17. Interpretation of Sections 15 and 16.

If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

END OF TERMS AND CONDITIONS

How to Apply These Terms to Your New Programs

If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

<one line to give the program's name and a brief idea of what it does.>
Copyright (C) <year>  <name of author>

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

<program>  Copyright (C) <year>  <name of author>
This program comes with ABSOLUTELY NO WARRANTY; for details type 'show w'.
This is free software, and you are welcome to redistribute it
under certain conditions; type 'show c' for details.

The hypothetical commands 'show w' and 'show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
`;

// -------------------------------------------------------------------
// CSS inyectado · prefijo .lic- para no colisionar con el juego.
// Reutiliza la paleta del bosque (variables CSS que ya define index.html)
// y los botones .btn / .btn.ghost / .btn.primary del propio juego.
// -------------------------------------------------------------------
const CSS = `
/* --- pie de la pantalla principal (aviso legal) --- */
#credit{display:flex;flex-direction:column;align-items:center;gap:5px;padding:0 12px;line-height:1.45}
#credit .lic-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 8px;font-size:11px;color:var(--ink-dim,#a8c4a0)}
#credit .lic-sep{color:var(--ink-faint,#6f8f6a)}
#credit .lic-attr{color:var(--sun,#ffd166);font-style:italic;font-size:10.5px;text-shadow:0 1px 3px rgba(0,0,0,.6)}
#credit .lic-pill{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(255,183,3,.45);background:rgba(255,183,3,.08);color:var(--sun,#ffd166);border-radius:999px;padding:3px 12px;font-family:inherit;font-weight:800;font-size:10.5px;letter-spacing:.04em;cursor:pointer;text-decoration:none;transition:background .18s,border-color .18s,transform .18s}
#credit .lic-pill:hover{background:rgba(255,183,3,.2);border-color:var(--amber,#ffb703);transform:translateY(-1px)}
#credit .lic-resources{font-size:10px;color:var(--ink-faint,#6f8f6a)}
#loadInner{padding-bottom:96px}
@media (max-height:740px){#credit .lic-resources{display:none}#loadInner{padding-bottom:72px}}
@media (max-width:760px){#credit{bottom:8px}#credit .lic-row{font-size:10px}#credit .lic-attr{font-size:9.5px}}
/* --- modal de licencia --- */
.lic-overlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(4,11,7,.72);backdrop-filter:blur(7px);opacity:0;pointer-events:none;transition:opacity .3s ease}
.lic-overlay.on{opacity:1;pointer-events:auto}
.lic-card{background:var(--glass,linear-gradient(160deg,rgba(12,32,22,.92),rgba(7,20,14,.88)));border:1px solid var(--line,rgba(143,209,79,.24));border-radius:20px;width:min(94vw,720px);max-height:88vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.6),inset 0 1px 0 rgba(234,246,230,.07);transform:translateY(16px) scale(.97);transition:transform .35s cubic-bezier(.2,1,.3,1)}
.lic-overlay.on .lic-card{transform:none}
.lic-head{display:flex;align-items:center;gap:12px;padding:18px 22px 12px;flex-shrink:0}
.lic-head-logo{font-size:30px;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))}
.lic-head h2{font-family:'Cinzel',serif;font-size:21px;color:var(--sun,#ffd166);letter-spacing:.07em}
.lic-sub{font-size:11.5px;color:var(--ink-dim,#a8c4a0);margin-top:2px}
.lic-x{margin-left:auto;width:36px;height:36px;border-radius:11px;border:1px solid var(--line,rgba(143,209,79,.24));background:rgba(7,20,14,.5);color:var(--ink,#eaf6e6);font-size:20px;line-height:1;cursor:pointer;transition:all .18s;flex-shrink:0}
.lic-x:hover{border-color:var(--amber,#ffb703);color:var(--sun,#ffd166);transform:translateY(-1px)}
.lic-tabs{display:flex;gap:8px;padding:4px 22px 12px;border-bottom:1px solid var(--line,rgba(143,209,79,.24));flex-shrink:0}
.lic-tab{border:1px solid var(--line,rgba(143,209,79,.24));background:rgba(7,20,14,.45);color:var(--ink-dim,#a8c4a0);border-radius:999px;padding:7px 16px;font-family:inherit;font-weight:800;font-size:12.5px;cursor:pointer;transition:all .18s}
.lic-tab:hover{border-color:var(--amber,#ffb703);color:var(--sun,#ffd166)}
.lic-tab.on{background:linear-gradient(135deg,var(--amber,#ffb703),var(--ember,#ff8c42));color:var(--pine-950,#071b12);border-color:transparent;box-shadow:0 4px 14px rgba(255,140,66,.35)}
.lic-body{overflow-y:auto;min-height:0;padding:16px 22px;scrollbar-width:thin;scrollbar-color:var(--amber,#ffb703) rgba(7,27,18,.9)}
.lic-body::-webkit-scrollbar{width:10px}
.lic-body::-webkit-scrollbar-track{background:rgba(7,27,18,.9);border-radius:8px}
.lic-body::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--amber,#ffb703),var(--ember,#ff8c42));border-radius:8px;border:2px solid rgba(7,27,18,.9)}
.lic-body::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,var(--sun,#ffd166),var(--amber,#ffb703))}
.lic-panel[hidden]{display:none!important}
.lic-app{display:flex;gap:14px;align-items:center;background:rgba(143,209,79,.07);border:1px solid var(--line,rgba(143,209,79,.24));border-radius:14px;padding:14px;margin-bottom:16px}
.lic-logo{font-size:34px;line-height:1;flex-shrink:0}
.lic-name{font-size:16px;font-weight:800;color:var(--ink,#eaf6e6)}
.lic-meta{font-size:12px;color:var(--ink-dim,#a8c4a0);margin-top:3px;line-height:1.55}
.lic-meta a,.lic-p a{color:var(--sky,#7cc4ff);text-decoration:none}
.lic-meta a:hover,.lic-p a:hover{text-decoration:underline}
.lic-h3{font-size:13px;color:var(--amber,#ffb703);letter-spacing:.06em;margin:14px 0 8px;font-weight:800}
.lic-p{font-size:12.5px;color:var(--ink-dim,#a8c4a0);line-height:1.65;margin-bottom:8px}
.lic-list{margin:0 0 6px 18px}
.lic-list li{font-size:12.5px;color:var(--ink-dim,#a8c4a0);line-height:1.7;margin-bottom:7px}
.lic-list b{color:var(--ink,#eaf6e6)}
.lic-quote{display:inline-block;margin-top:5px;background:rgba(255,183,3,.1);border:1px dashed rgba(255,183,3,.5);border-radius:8px;padding:5px 10px;color:var(--sun,#ffd166);font-size:12px;font-style:italic}
.lic-credits{list-style:none;margin:0}
.lic-credits li{font-size:12px;color:var(--ink-dim,#a8c4a0);line-height:1.7;padding:2px 0 2px 16px;position:relative}
.lic-credits li::before{content:'▸';position:absolute;left:0;color:var(--leaf-dim,#5a9c3f)}
.lic-link{border:none;background:none;color:var(--sky,#7cc4ff);font:inherit;font-weight:800;cursor:pointer;text-decoration:underline;padding:0}
.lic-code{background:rgba(143,209,79,.12);border:1px solid var(--line,rgba(143,209,79,.24));padding:1px 7px;border-radius:6px;color:var(--leaf,#8fd14f);font-size:11.5px}
.lic-pre{white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;line-height:1.65;color:#cfe3c8;background:rgba(7,20,14,.55);border:1px solid var(--line,rgba(143,209,79,.24));border-radius:12px;padding:14px 16px;margin:0}
.lic-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 22px 18px;border-top:1px solid var(--line,rgba(143,209,79,.24));flex-shrink:0}
.lic-foot .btn{padding:10px 18px;font-size:13.5px}
.lic-foot-spacer{flex:1}
@media (max-width:600px){.lic-head{padding:14px 16px 10px}.lic-tabs{padding:2px 16px 10px}.lic-body{padding:12px 16px}.lic-foot{padding:12px 16px 14px}.lic-head h2{font-size:18px}}
/* Equipos lentos / menos movimiento (solo afecta a este módulo) */
@media (prefers-reduced-motion:reduce){.lic-overlay,.lic-card,.lic-tab,.lic-x,#credit .lic-pill{transition:none!important;animation:none!important}}
`;

// -------------------------------------------------------------------
// ESTADO PRIVADO DEL MÓDULO (nada global salvo window.__lic para debug)
// -------------------------------------------------------------------
let overlay = null, opener = null;
let tabS = null, tabF = null, panelS = null, panelF = null;

// --- inyectar estilos ---
function injectStyles() {
  const s = document.createElement('style');
  s.id = 'licStyles';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// -------------------------------------------------------------------
// PIE DE LA PANTALLA PRINCIPAL
// Conserva el texto original de créditos de recursos (#credit) y añade
// encima la línea legal con la atribución obligatoria §7(b) + botones.
// -------------------------------------------------------------------
function buildFooter() {
  const credit = document.getElementById('credit');
  if (!credit) return;
  const resources = credit.textContent.trim(); // texto original del juego
  credit.textContent = '';

  const row = document.createElement('div');
  row.className = 'lic-row';
  row.innerHTML =
    '<span>© 2026 <b>Samuel A. Cegovia C.</b></span>' +
    '<span class="lic-sep">·</span>' +
    '<span>GNU GPLv3 + atribución §7(b)</span>' +
    '<span class="lic-sep">·</span>';

  const btnLic = document.createElement('button');
  btnLic.type = 'button';
  btnLic.className = 'lic-pill';
  btnLic.id = 'licOpenFooter';
  btnLic.textContent = '📜 Licencia completa';
  btnLic.title = 'Abrir el modal con la licencia íntegra y los créditos';
  btnLic.addEventListener('click', () => openModal(btnLic));
  row.appendChild(btnLic);

  const git = document.createElement('a');
  git.className = 'lic-pill';
  git.href = REPO;
  git.target = '_blank';
  git.rel = 'noopener';
  git.textContent = '🐙 GitHub';
  row.appendChild(git);
  credit.appendChild(row);

  const attr = document.createElement('div');
  attr.className = 'lic-attr';
  attr.textContent = ATTR; // atribución obligatoria visible (GPLv3 §7(b))
  credit.appendChild(attr);

  const res = document.createElement('div');
  res.className = 'lic-resources';
  res.textContent = resources; // créditos de terceros originales, intactos
  credit.appendChild(res);
}

// -------------------------------------------------------------------
// MODAL DE LICENCIA (Resumen / Texto completo)
// -------------------------------------------------------------------
function buildModal() {
  overlay = document.createElement('div');
  overlay.className = 'lic-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'licTitle');
  overlay.innerHTML = `
  <div class="lic-card">
    <div class="lic-head">
      <div class="lic-head-logo">🌲</div>
      <div>
        <h2 id="licTitle">Licencia y créditos</h2>
        <div class="lic-sub">Bosque Ámbar · GNU GPLv3 + atribución §7(b)</div>
      </div>
      <button class="lic-x" id="licX" type="button" aria-label="Cerrar">×</button>
    </div>
    <div class="lic-tabs" role="tablist">
      <button class="lic-tab on" id="licTabS" type="button" role="tab" aria-selected="true">📋 Resumen</button>
      <button class="lic-tab" id="licTabF" type="button" role="tab" aria-selected="false">📜 Texto completo</button>
    </div>
    <div class="lic-body">
      <section class="lic-panel" id="licPanelS">
        <div class="lic-app">
          <div class="lic-logo">🌲</div>
          <div>
            <div class="lic-name">Bosque Ámbar · Mundo Abierto</div>
            <div class="lic-meta">Juego 3D de mundo abierto · HTML + three.js + WebAudio</div>
            <div class="lic-meta">Desarrollado por <b>Samuel A. Cegovia C.</b> · Año de desarrollo inicial: <b>2026</b></div>
            <div class="lic-meta">Contacto: <a href="mailto:${MAIL}">${MAIL}</a> ·
              <a href="${REPO}" target="_blank" rel="noopener">Repositorio oficial</a></div>
          </div>
        </div>
        <h3 class="lic-h3">📜 Licencia · GNU GPLv3 + atribución</h3>
        <p class="lic-p">Copyright © 2026 <b>Samuel A. Cegovia C.</b></p>
        <ol class="lic-list">
          <li><b>Software libre (GPLv3):</b> puedes descargar, usar, estudiar, modificar y redistribuir este código, incluso comercialmente.</li>
          <li><b>Copyleft:</b> si distribuyes una versión original o modificada, debe seguir bajo GPLv3 y con el código fuente disponible. No puede cerrarse en un producto propietario.</li>
          <li><b>Atribución obligatoria (GPLv3 §7(b)):</b> toda copia, versión modificada o proyecto derivado debe conservar, en el código y en los avisos legales visibles (como este diálogo), el texto:
            <span class="lic-quote">${ATTR}</span></li>
          <li><b>Comparte tus mejoras:</b> la norma del proyecto es enviar los cambios al repositorio oficial (pull request) o al correo del autor.</li>
          <li><b>Sin garantía:</b> el software se ofrece «tal cual», sin garantía de ningún tipo.</li>
        </ol>
        <h3 class="lic-h3">🧩 Recursos de terceros</h3>
        <ul class="lic-credits">
          <li><b>three.js</b> (r160) — licencia MIT, cargado desde CDN (jsdelivr).</li>
          <li><b>RobotExpressive.glb</b> — modelo de los ejemplos oficiales de three.js.</li>
          <li><b>Nunito</b> y <b>Cinzel</b> — tipografías libres (SIL OFL) vía Fontsource.</li>
          <li><b>Audio</b> — 100% sintetizado en tiempo real con WebAudio (obra propia).</li>
        </ul>
        <p class="lic-p" style="margin-top:10px">El texto íntegro (GPLv3 + términos adicionales) está en la pestaña
          <button class="lic-link" id="licGoFull" type="button">Texto completo</button>
          y en el archivo <code class="lic-code">licence</code> del repositorio.</p>
      </section>
      <section class="lic-panel" id="licPanelF" hidden>
        <pre class="lic-pre" id="licPre"></pre>
      </section>
    </div>
    <div class="lic-foot">
      <button class="btn ghost" id="licDownload" type="button">⬇ Descargar licence</button>
      <a class="btn ghost" href="${REPO}" target="_blank" rel="noopener">🐙 GitHub</a>
      <span class="lic-foot-spacer"></span>
      <button class="btn primary" id="licOk" type="button">Entendido</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);

  // El texto se asigna con textContent → seguro, sin interpretar HTML.
  document.getElementById('licPre').textContent = LICENSE_TEXT;

  tabS = document.getElementById('licTabS');
  tabF = document.getElementById('licTabF');
  panelS = document.getElementById('licPanelS');
  panelF = document.getElementById('licPanelF');

  tabS.addEventListener('click', () => setTab('summary'));
  tabF.addEventListener('click', () => setTab('full'));
  document.getElementById('licGoFull').addEventListener('click', () => setTab('full'));
  document.getElementById('licX').addEventListener('click', closeModal);
  document.getElementById('licOk').addEventListener('click', closeModal);
  document.getElementById('licDownload').addEventListener('click', downloadLicence);

  // Clic en el fondo oscuro (fuera de la tarjeta) → cerrar.
  overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeModal(); });
}

function setTab(which) {
  const full = which === 'full';
  tabS.classList.toggle('on', !full);
  tabF.classList.toggle('on', full);
  tabS.setAttribute('aria-selected', String(!full));
  tabF.setAttribute('aria-selected', String(full));
  panelS.hidden = full;
  panelF.hidden = !full;
  overlay.querySelector('.lic-body').scrollTop = 0;
}

function openModal(from) {
  if (!overlay) return;
  opener = from || document.activeElement;
  overlay.classList.add('on');
  const x = document.getElementById('licX');
  try { x.focus({ preventScroll: true }); } catch (_) { x.focus(); }
  console.info('[license] modal abierto');
}

function closeModal() {
  if (!overlay || !overlay.classList.contains('on')) return;
  overlay.classList.remove('on');
  if (opener && opener.isConnected) {
    try { opener.focus({ preventScroll: true }); } catch (_) {}
  }
  opener = null;
}

// Descarga el texto íntegro como archivo 'licence' (funciona sin servidor).
function downloadLicence() {
  try {
    const blob = new Blob([LICENSE_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'licence';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    console.info('[license] licence descargado');
  } catch (err) {
    console.error('[license] no se pudo descargar:', err);
  }
}

// -------------------------------------------------------------------
// TECLADO EN FASE DE CAPTURA
// Se ejecuta ANTES que los listeners del juego (que están en burbuja):
// con el modal abierto, Esc cierra el modal y NINGUNA tecla llega al
// juego (ni pausa, ni movimiento, ni silenciar). Tab queda atrapado
// dentro del modal por accesibilidad. Con el modal cerrado, este
// listener no interfiere en absoluto.
// -------------------------------------------------------------------
document.addEventListener('keydown', (e) => {
  if (!overlay || !overlay.classList.contains('on')) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    closeModal();
    return;
  }
  if (e.key === 'Tab') {
    const f = Array.from(overlay.querySelectorAll('button, a[href]'))
      .filter(el => el.offsetParent !== null);
    if (f.length) {
      const first = f[0], last = f[f.length - 1];
      if (!overlay.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  e.stopPropagation();
}, true);

// -------------------------------------------------------------------
// BOTÓN DISCRETO EN LA PAUSA (para consultarla también dentro del juego)
// -------------------------------------------------------------------
function injectPauseButton() {
  const row = document.querySelector('#pause .btnrow');
  if (!row || document.getElementById('licPauseBtn')) return;
  const b = document.createElement('button');
  b.className = 'btn ghost';
  b.id = 'licPauseBtn';
  b.type = 'button';
  b.textContent = '📜 Licencia';
  b.title = 'Licencia GPLv3 + atribución y créditos del proyecto';
  b.addEventListener('click', () => openModal(b));
  row.appendChild(b);
}

// -------------------------------------------------------------------
// ARRANQUE (con defer, el DOM ya está listo; si algo falla, se registra
// en consola y el juego continúa intacto)
// -------------------------------------------------------------------
try {
  injectStyles();
  buildFooter();
  buildModal();
  injectPauseButton();
  // Atajo de depuración en consola: __lic.open() / __lic.close()
  window.__lic = { open: () => openModal(null), close: closeModal };
  console.info('[license] módulo listo · GPLv3 + atribución §7(b)');
} catch (err) {
  console.error('[license] error al inicializar (el juego no se ve afectado):', err);
}

})();