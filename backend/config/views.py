from django.shortcuts import render


def _render_page(request, template_name, *, show_footer=True):
    """Render a static frontend page through Django without business logic."""
    return render(request, template_name, {"show_footer": show_footer})


def home(request):
    return _render_page(request, "pages/index.html")


def about(request):
    return _render_page(request, "pages/about.html")


def courses(request):
    return _render_page(request, "pages/courses.html")


def contact(request):
    return _render_page(request, "pages/contact.html")


def login(request):
    return _render_page(request, "pages/login.html")


def register(request):
    return _render_page(request, "pages/register.html")


def forgot_password(request):
    return _render_page(request, "pages/forgot_password.html", show_footer=False)


def privacy(request):
    return _render_page(request, "pages/privacy.html")


def terms(request):
    return _render_page(request, "pages/terms.html")
