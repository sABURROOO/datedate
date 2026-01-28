from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

def create_handout():
    doc = Document()
    
    # --- HEADER SECTION (The "Hat") ---
    header_style = doc.styles['Normal']
    header_font = header_style.font
    header_font.name = 'Sylfaen' # Standard Georgian font
    header_font.size = Pt(10)
    
    header_text = [
        "ილიას სახელმწიფო უნივერსიტეტი | ბიზნესის სკოლა | თბილისი, 2025",
        "კურსი: აკადემიური ნაშრომი",
        "ხელმძღვანელი: თეიმურაზ ვაშაკიძე",
        "სტუდენტი: ნინი შარუხია"
    ]
    
    for line in header_text:
        p = doc.add_paragraph(line)
        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        p.paragraph_format.space_after = Pt(0)

    doc.add_paragraph("_" * 80) # Horizontal line

    # --- TITLE ---
    title = doc.add_paragraph("ქალის რეპრეზენტაცია ქართულ კინოში:\nგენდერული უთანასწორობის კულტურული საფუძვლები")
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.runs[0].bold = True
    title.runs[0].font.size = Pt(14)
    title.runs[0].font.name = 'Sylfaen'
    
    subtitle = doc.add_paragraph("(მე-20 საუკუნის დასაწყისიდან დღემდე)")
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.runs[0].font.size = Pt(12)
    subtitle.runs[0].font.name = 'Sylfaen'
    
    doc.add_paragraph() # Spacer

    # --- BODY CONTENT ---
    body_font_size = Pt(11)

    def add_section_title(text):
        p = doc.add_paragraph(text)
        p.runs[0].bold = True
        p.runs[0].font.size = Pt(12)
        p.runs[0].font.name = 'Sylfaen'
        return p

    def add_body_text(text, bold=False, bullet=False):
        p = doc.add_paragraph(text, style='List Bullet' if bullet else 'Normal')
        if bold:
            p.runs[0].bold = True
        p.runs[0].font.size = body_font_size
        p.runs[0].font.name = 'Sylfaen'
        p.paragraph_format.space_after = Pt(6)

    # 1. Structure
    add_section_title("1. მოხსენების სტრუქტურა / გეგმა")
    plan_items = [
        "შესავალი: საკვლევი პრობლემა და კითხვები;",
        "თეორიული ჩარჩო: მალვეი, ბანდურა, გერბნერი;",
        "ემპირიული მონაცემები: 2025 წლის სტატისტიკა;",
        "ანალიზი: კინო, როგორც გენდერული იერარქიის კონსტრუქტორი;",
        "დასკვნა;",
        "გამოყენებული ლიტერატურა."
    ]
    for item in plan_items:
        add_body_text(item, bullet=True)

    # 2. Introduction
    add_section_title("2. შესავალი და საკვლევი პრობლემა")
    add_body_text("ძირითადი თეზისი: საქართველოში გენდერული უთანასწორობა მჭიდრო კავშირიშია კულტურულ ნორმებთან. ვიზუალური კულტურა (კინო) არა მხოლოდ ასახავს რეალობას, არამედ აქტიურად მონაწილეობს გენდერული დომინაციის გამყარებაში.", bullet=True)
    add_body_text("საკვლევი კითხვა: რა ფორმით ვლინდება გენდერული უთანასწორობის კულტურული საფუძვლები ქართულ კინოში და რა გავლენას ახდენს ქალის შეზღუდული რეპრეზენტაცია საზოგადოებრივ ცნობიერებაზე?", bold=True)
    
    doc.add_paragraph("_" * 60).alignment = WD_ALIGN_PARAGRAPH.CENTER # Notes space

    # 3. Theory
    add_section_title("3. თეორიული ჩარჩო (საკვანძო კონცეფციები)")
    add_body_text("ლორა მალვეი (Male Gaze): ტრადიციულ კინოში ქალი „სანახაობაა“ (ობიექტი), მამაკაცი კი „მოქმედი სუბიექტი“. ეს ქმნის სტრუქტურულ ასიმეტრიას.", bullet=True)
    add_body_text("ალბერტ ბანდურა (სოციალური სწავლება): მაყურებელი ქვეცნობიერად იმეორებს ეკრანზე ნანახ ქცევას. პასიური ქალის როლი აღიქმება „ნორმად“.", bullet=True)
    add_body_text("ჯორჯ გერბნერი (კულტივაციის თეორია): მედია ქმნის რეალობას. ეკრანული სტერეოტიპები მკვიდრდება ცხოვრებაში.", bullet=True)
    
    doc.add_paragraph("_" * 60).alignment = WD_ALIGN_PARAGRAPH.CENTER

    # 4. Context & Conclusion
    add_section_title("4. სოციალური კონტექსტი და დასკვნა")
    add_body_text("მსოფლიო ეკონომიკური ფორუმი (2025): საქართველოში გენდერული თანასწორობა მიღწეულია მხოლოდ 73%-ით. პრობლემატურია პოლიტიკა და ეკონომიკა.", bullet=True)
    add_body_text("დასკვნა: ქართული კინო ისტორიულად აბეტონებს სტერეოტიპებს. გენდერული ბალანსისთვის აუცილებელია კულტურული რეპრეზენტაციის ცვლილება.", bullet=True)

    # 5. Bibliography
    add_section_title("ბიბლიოგრაფია")
    biblio = [
        "Bandura, A. (1963). Imitation of Film-Mediated Aggressive Models.",
        "Gerbner, G., & Gross, L. (1976). Living with Television: The Violence Profile.",
        "Mulvey, L. (1975). Visual and Other Pleasures.",
        "World Economic Forum. (2025). The Global Gender Gap Report 2025."
    ]
    for b in biblio:
        p = doc.add_paragraph(b)
        p.runs[0].font.size = Pt(9)
        p.runs[0].font.name = 'Sylfaen'

    # Save
    file_path = "/mnt/data/Nini_Sharukhia_Handout.docx"
    doc.save(file_path)
    return file_path