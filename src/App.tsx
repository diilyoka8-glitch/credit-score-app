/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Settings, Bot, Search, CreditCard, TrendingUp, ShieldAlert, CheckCircle2, Info, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types for our data
interface DecisionDetail {
  decision: string;
  reason: string;
  advice: string;
}

interface AnalysisResult {
  human: DecisionDetail;
  algorithm: DecisionDetail;
  ml: DecisionDetail;
}

export default function App() {
  // State for inputs
  const [income, setIncome] = useState<number>(1200);
  const [debt, setDebt] = useState<number>(235);
  const [savings, setSavings] = useState<number>(2000);
  const [age, setAge] = useState<number>(23);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // 1. Human Decision Logic (Expert Simulation)
  const getHumanDecision = (inc: number, dbt: number): DecisionDetail => {
    if (inc > 2000 && dbt < 500) {
      return {
        decision: "Одобрить",
        reason: "Высокий уровень дохода при минимальной долговой нагрузке внушает доверие эксперту.",
        advice: "Ваш профиль идеален. Продолжайте поддерживать текущий баланс доходов и расходов."
      };
    }
    if (dbt > 2000) {
      return {
        decision: "Отказать",
        reason: "Слишком высокий уровень долга. Эксперт видит высокий риск неплатежеспособности.",
        advice: "Рекомендуется снизить общую задолженность до уровня менее 1000 перед повторной подачей."
      };
    }
    return {
      decision: "Нужно дополнительное рассмотрение",
      reason: "Показатели находятся в 'серой зоне'. Требуется ручная проверка выписок.",
      advice: "Подготовьте справки о дополнительных источниках дохода или закройте мелкие кредиты."
    };
  };

  // 2. Algorithm Logic (Hard Rules)
  const getAlgoDecision = (inc: number, dbt: number): DecisionDetail => {
    if (inc > 1000 && dbt < 500) {
      return {
        decision: "Approve",
        reason: "Income > 1000 AND Debt < 500. Все жесткие критерии автоматического одобрения выполнены.",
        advice: "Автоматическая система дала зеленый свет. Никаких действий не требуется."
      };
    }
    if (dbt > 2000) {
      return {
        decision: "Reject",
        reason: "Debt > 2000. Сработал стоп-фактор по максимальному уровню задолженности.",
        advice: "Алгоритм блокирует заявку. Снизьте долг ниже 2000 для прохождения фильтра."
      };
    }
    return {
      decision: "Review",
      reason: "Условия для авто-одобрения не выполнены, но критических нарушений нет.",
      advice: "Система перенаправила заявку на ручной аудит. Ожидайте звонка оператора."
    };
  };

  // 3. ML Model Simulation
  const getMLDecision = (inc: number, dbt: number, svg: number, ag: number): DecisionDetail => {
    const score = (inc * 0.4) - (dbt * 0.5) + (svg * 0.2) + (ag * 2);
    
    if (score > 1200) {
      return {
        decision: "Good",
        reason: "Модель предсказывает 98% вероятность успешного возврата кредита на основе вашего профиля.",
        advice: "Вам могут быть доступны пониженные процентные ставки как премиальному клиенту."
      };
    }
    if (score > 400) {
      return {
        decision: "Medium",
        reason: "Средний уровень риска. Модель видит потенциал, но сбережения могли бы быть выше.",
        advice: "Увеличение суммы на накопительном счете на 10-15% значительно улучшит ваш ML-рейтинг."
      };
    }
    return {
      decision: "Bad",
      reason: "Высокая вероятность дефолта. Сочетание низкого дохода и возраста/долга оценивается негативно.",
      advice: "Попробуйте привлечь созаемщика или предоставьте залоговое имущество для снижения рисков."
    };
  };

  const handleAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const human = getHumanDecision(income, debt);
      const algorithm = getAlgoDecision(income, debt);
      const ml = getMLDecision(income, debt, savings, age);
      
      setResult({ human, algorithm, ml });
      setIsAnalyzing(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl mb-4 shadow-lg shadow-indigo-200">
            <CreditCard className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
            Система оценки кредитного клиента
          </h1>
          <p className="text-slate-500">
            Детальный анализ: Человек vs Алгоритм vs ML
          </p>
        </header>

        {/* Input Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Income */}
            <InputGroup 
              label="Income (Доход)" 
              icon={<TrendingUp className="w-4 h-4 text-blue-500" />}
              value={income}
              onChange={setIncome}
            />
            {/* Debt */}
            <InputGroup 
              label="Debt (Долг)" 
              icon={<ShieldAlert className="w-4 h-4 text-red-500" />}
              value={debt}
              onChange={setDebt}
            />
            {/* Savings */}
            <InputGroup 
              label="Savings (Сбережения)" 
              icon={<CheckCircle2 className="w-4 h-4 text-green-500" />}
              value={savings}
              onChange={setSavings}
            />
            {/* Age */}
            <InputGroup 
              label="Age (Возраст)" 
              icon={<User className="w-4 h-4 text-purple-500" />}
              value={age}
              onChange={setAge}
            />
          </div>

          <button
            onClick={handleAnalysis}
            disabled={isAnalyzing}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            {isAnalyzing ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Search className="w-5 h-5" />
                🔍 Запустить глубокий анализ
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6">
                <DetailedResultCard 
                  icon={<User className="w-6 h-6" />}
                  label="👤 Решение человека (Эксперт)"
                  data={result.human}
                  theme="amber"
                />
                <DetailedResultCard 
                  icon={<Settings className="w-6 h-6" />}
                  label="⚙️ Алгоритм (Жесткие правила)"
                  data={result.algorithm}
                  theme="blue"
                />
                <DetailedResultCard 
                  icon={<Bot className="w-6 h-6" />}
                  label="🤖 ML модель (Вероятностный подход)"
                  data={result.ml}
                  theme="purple"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function InputGroup({ label, icon, value, onChange }: { label: string, icon: React.ReactNode, value: number, onChange: (v: number) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
        {icon}
        {label}
      </label>
      <input 
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
        placeholder="Введите значение..."
      />
    </div>
  );
}

function DetailedResultCard({ icon, label, data, theme }: { 
  icon: React.ReactNode, 
  label: string, 
  data: DecisionDetail,
  theme: 'amber' | 'blue' | 'purple'
}) {
  const themes = {
    amber: "bg-amber-50 text-amber-900 border-amber-200 shadow-amber-100",
    blue: "bg-blue-50 text-blue-900 border-blue-200 shadow-blue-100",
    purple: "bg-purple-50 text-purple-900 border-purple-200 shadow-purple-100"
  };

  const badgeThemes = {
    amber: "bg-amber-200 text-amber-900",
    blue: "bg-blue-200 text-blue-900",
    purple: "bg-purple-200 text-purple-900"
  };

  // Dynamic badge color based on decision status
  const getStatusColor = (decision: string) => {
    const d = decision.toLowerCase();
    if (d.includes('одобрить') || d.includes('approve') || d.includes('good')) return 'bg-green-500 text-white';
    if (d.includes('отказать') || d.includes('reject') || d.includes('bad')) return 'bg-red-500 text-white';
    return 'bg-amber-500 text-white';
  };

  return (
    <div className={`rounded-3xl border p-6 md:p-8 shadow-xl transition-all hover:scale-[1.01] ${themes[theme]}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-2xl bg-white shadow-sm`}>
            {icon}
          </div>
          <h3 className="text-xl font-bold">{label}</h3>
        </div>
        <div className={`px-6 py-2 rounded-full font-black text-sm uppercase tracking-wider shadow-sm ${getStatusColor(data.decision)}`}>
          {data.decision}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold opacity-70 uppercase tracking-widest">
            <Info className="w-4 h-4" />
            Причина
          </div>
          <p className="text-lg leading-relaxed font-medium">
            {data.reason}
          </p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold opacity-70 uppercase tracking-widest">
            <Lightbulb className="w-4 h-4" />
            Рекомендация
          </div>
          <p className="text-lg leading-relaxed font-medium">
            {data.advice}
          </p>
        </div>
      </div>
    </div>
  );
}
