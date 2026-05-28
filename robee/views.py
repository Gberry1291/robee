from django.views.generic import TemplateView
from django.shortcuts import render

class Tictactoe(TemplateView):
    template_name= 'robee/tictactoe.html'
    def get(self, request):

        args={}
        return render(request,self.template_name,args)